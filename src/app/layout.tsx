import type { Metadata } from "next";
import "./globals.css";
import KakaoChatButton from "@/components/KakaoChatButton";

export const metadata: Metadata = {
  title: "scnd.kr",
  description:
    "올해 Claude를 도입해 반복 업무를 줄이는 자동화 스튜디오. 회의, 예약, 정산, 알림, 리포트를 작게 바꿉니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <KakaoChatButton />
      </body>
    </html>
  );
}
