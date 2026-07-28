"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const res = await fetch("/api/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setSubmitting(false);

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "제출에 실패했어요. 잠시 후 다시 시도해 주세요.");
      return;
    }

    form.reset();
    setDone(true);
  };

  if (done) {
    return <p className="form-status ok">접수됐습니다. 확인 후 연락드릴게요.</p>;
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <label className="form-row">
        <span>유형 *</span>
        <select name="type" defaultValue="문의" required>
          <option value="문의">문의</option>
          <option value="자료삭제요청">자료삭제요청</option>
        </select>
      </label>

      <label className="form-row">
        <span>제목 *</span>
        <input type="text" name="title" required />
      </label>

      <label className="form-row">
        <span>내용 *</span>
        <textarea name="message" rows={6} required />
      </label>

      {error && <p className="form-status err">{error}</p>}

      <button type="submit" className="button submit-button" disabled={submitting}>
        {submitting ? "제출 중…" : "제출"}
      </button>
    </form>
  );
}
