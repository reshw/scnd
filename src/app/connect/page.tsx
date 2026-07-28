import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "scnd.kr — Contact",
  description: "문의 및 자료 삭제 요청을 남겨주세요.",
};

export default function ConnectPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <p className="eyebrow">Contact</p>
            <h1>문의하기</h1>
            <p className="section-lead">문의나 자료 삭제 요청을 남겨주시면 확인 후 연락드립니다.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
