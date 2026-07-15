"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function InquiryForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const res = await fetch("/api/inquiry", {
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

    router.push("/thanks");
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <label className="form-row">
        <span>이름 / 상호 *</span>
        <input type="text" name="name" required />
      </label>

      <label className="form-row">
        <span>연락처(전화번호) *</span>
        <input type="tel" name="phone" required placeholder="01012345678" />
      </label>

      <label className="form-row">
        <span>이메일</span>
        <input type="email" name="email" />
      </label>

      <label className="form-row">
        <span>관심 상품</span>
        <select name="package" defaultValue="알림톡 · 메시지 자동화">
          <option value="알림톡 · 메시지 자동화">알림톡 · 메시지 자동화</option>
          <option value="예약 · 정산 자동화 시스템">예약 · 정산 자동화 시스템</option>
          <option value="데이터 리포트 자동화">데이터 리포트 자동화</option>
          <option value="기타/미정">기타 / 잘 모르겠음</option>
        </select>
      </label>

      <label className="form-row">
        <span>현재 반복하고 계신 업무, 원하는 결과 *</span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="예: 매주 예약 접수를 엑셀로 정리하는데 너무 오래 걸려요. 자동으로 집계됐으면 좋겠어요."
        />
      </label>

      {error && <p className="form-status err">{error}</p>}

      <button type="submit" className="button submit-button" disabled={submitting}>
        {submitting ? "제출 중…" : "상담 신청하기"}
      </button>
      <p className="form-note">
        제출하신 정보는 상담 목적으로만 사용되며, 상담 확정 전에는 어떠한 결제도 진행되지
        않습니다.
      </p>
    </form>
  );
}
