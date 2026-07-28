import nodemailer, { type Transporter } from "nodemailer";

const SMTP_USER = process.env.NAVER_SMTP_USER;
const SMTP_PASS = process.env.NAVER_SMTP_PASS;

let transporter: Transporter | null = null;

function getTransport() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.naver.com",
      port: 587,
      secure: false, // STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
}

export async function sendContactNotice(params: {
  type: string;
  title: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!SMTP_USER || !SMTP_PASS) {
    return { ok: false, error: "NAVER_SMTP_USER/PASS 미설정" };
  }

  try {
    await getTransport().sendMail({
      from: `"scnd.kr Contact" <${SMTP_USER}>`,
      to: "sky@scnd.kr",
      subject: `[scnd.kr 문의] (${params.type}) ${params.title}`,
      text: [
        "새 문의가 접수됐습니다.",
        "",
        `유형: ${params.type}`,
        `제목: ${params.title}`,
        "",
        "내용:",
        params.message,
      ].join("\n"),
    });
    return { ok: true };
  } catch (e) {
    console.error("[EMAIL] 문의 알림 발송 실패:", e);
    return { ok: false, error: e instanceof Error ? e.message : "발송 실패" };
  }
}

export async function sendInquiryNotice(params: {
  name: string;
  phone: string;
  email?: string;
  packageName: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!SMTP_USER || !SMTP_PASS) {
    return { ok: false, error: "NAVER_SMTP_USER/PASS 미설정" };
  }

  try {
    // 네이버 SMTP는 인증 계정과 다른 from을 거부함
    await getTransport().sendMail({
      from: `"scnd.kr 상담" <${SMTP_USER}>`,
      to: "sky@scnd.kr",
      replyTo: params.email || undefined,
      subject: `[scnd.kr 상담신청] ${params.name} — ${params.packageName}`,
      text: [
        "새 상담 신청이 접수됐습니다.",
        "",
        `이름/상호: ${params.name}`,
        `연락처: ${params.phone}`,
        `이메일: ${params.email || "(미입력)"}`,
        `관심 상품: ${params.packageName}`,
        "",
        "내용:",
        params.message,
      ].join("\n"),
    });
    return { ok: true };
  } catch (e) {
    console.error("[EMAIL] 상담 신청 알림 발송 실패:", e);
    return { ok: false, error: e instanceof Error ? e.message : "발송 실패" };
  }
}
