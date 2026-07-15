import type { Metadata } from "next";
import "./globals.css";
import KakaoChatButton from "@/components/KakaoChatButton";

export const metadata: Metadata = {
  title: "scnd.kr — Scene Design Studio",
  description:
    "앱 개발부터 고객경험 설계, 반복 업무 자동화 컨설팅까지. 디지털과 오프라인을 연결하는 씬 디자인을 만듭니다.",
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
