import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ThanksPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <p className="eyebrow">Inquiry received</p>
            <h1>상담이 접수됐습니다.</h1>
            <p>
              남겨주신 연락처로 1~2일 내 카카오톡 또는 문자로 연락드릴게요.
              <br />
              상담 확정 전에는 어떠한 결제도 진행되지 않으니 안심하세요.
            </p>
            <p className="hero-cta">
              <Link className="button" href="/services">
                상품 다시 보기
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
