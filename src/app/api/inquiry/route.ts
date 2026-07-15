import { NextResponse } from "next/server";
import { sendInquiryNotice } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const packageName = String(body.package ?? "기타/미정").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !phone || !message) {
    return NextResponse.json(
      { error: "이름, 연락처, 내용은 필수예요." },
      { status: 400 }
    );
  }

  const result = await sendInquiryNotice({ name, phone, email, packageName, message });
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error ?? "발송에 실패했어요." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
