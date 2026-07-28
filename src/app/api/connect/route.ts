import { NextResponse } from "next/server";
import { sendContactNotice } from "@/lib/email";

const TYPES = ["문의", "자료삭제요청"];

export async function POST(request: Request) {
  const body = await request.json();
  const type = String(body.type ?? "").trim();
  const title = String(body.title ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!TYPES.includes(type) || !title || !message) {
    return NextResponse.json(
      { error: "유형, 제목, 내용은 필수예요." },
      { status: 400 }
    );
  }

  const result = await sendContactNotice({ type, title, message });
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error ?? "발송에 실패했어요." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
