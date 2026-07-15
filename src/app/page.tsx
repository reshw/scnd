import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <h1>Scene Design for better experiences</h1>
            <p>
              앱 개발부터 고객경험 설계, 부동산 운영 상품 개발까지
              <br />
              디지털과 오프라인을 연결하는 씬 디자인을 만듭니다.
            </p>
            <p className="hero-cta">
              <Link className="button" href="/services">
                어떤 일을 하는지 보기
              </Link>
            </p>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <h2>About scnd.kr</h2>
            <p>
              scnd.kr은 &ldquo;Scene Design&rdquo;의 정신을 담아, 사람과 공간, 서비스를
              연결하는 경험을 설계합니다. 우리는 단순한 기능 구현을 넘어 사람들이
              머무르고, 움직이고, 기록할 수 있는 씬을 만들어갑니다.
            </p>
          </div>
        </section>

        <section id="apps" className="section section--alt">
          <div className="container">
            <h2>Our Apps</h2>
            <div className="cards">
              <article className="card">
                <h3>Geha (LoungeAP)</h3>
                <p>공간 예약, 커뮤니티 관리, 멤버십을 연결하는 라운지 관리 앱입니다.</p>
              </article>

              <article className="card">
                <h3>Cardio</h3>
                <p>운동 계획, 트래킹, 성과 분석을 통합한 운동 관리 앱입니다.</p>
              </article>

              <article className="card">
                <h3>More to come</h3>
                <p>새로운 씬 디자인 프로젝트가 계속 추가됩니다. 언제든지 문의해주세요.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <h2>Services</h2>
            <p className="section-lead">
              실제로 운영 중인 시스템 경험을 바탕으로, 반복 업무를 자동화해드립니다.
            </p>
            <div className="cards">
              <article className="card">
                <h3>알림톡 · 메시지 자동화</h3>
                <p className="price-tag" style={{ fontSize: "1.2rem" }}>
                  80만원 ~
                </p>
                <p>예약/주문 확인 알림톡 자동 발송, 미납 리마인드까지.</p>
              </article>
              <article className="card">
                <h3>예약 · 정산 자동화 시스템</h3>
                <p className="price-tag" style={{ fontSize: "1.2rem" }}>
                  150만원 ~
                </p>
                <p>온라인 예약 접수부터 N빵·회비 정산 자동 계산까지.</p>
              </article>
              <article className="card">
                <h3>데이터 리포트 자동화</h3>
                <p className="price-tag" style={{ fontSize: "1.2rem" }}>
                  100만원 ~
                </p>
                <p>공공 API·크롤링 기반 정기 리포트 자동 발송.</p>
              </article>
            </div>
            <p className="card-footer" style={{ marginTop: "1.5rem" }}>
              <Link className="button" href="/services">
                상품 자세히 보기 &amp; 상담 신청
              </Link>
            </p>
          </div>
        </section>

        <section id="contact" className="section section--alt">
          <div className="container">
            <h2>Contact</h2>
            <p>함께할 프로젝트나 궁금한 점이 있다면 아래로 연락주세요.</p>
            <ul className="contact-list">
              <li>
                이메일: <a href="mailto:sky@scnd.kr">sky@scnd.kr</a>
              </li>
              <li>
                웹: <a href="https://scnd.kr">https://scnd.kr</a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
