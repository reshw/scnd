import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "scnd.kr — Claude 자동화로 반복 업무를 없앱니다",
  description:
    "회의록, 주간보고, 예약 정산, 알림 발송, 데이터 정리를 줄이는 실전 자동화. 올해 Claude 도입을 고민 중이라면 여기서 시작하세요.",
};

const painPoints = [
  {
    title: "회의와 보고",
    body: "회의록, 주간보고, 할일 정리. 썼는데 남지 않는 일을 줄입니다.",
  },
  {
    title: "예약과 정산",
    body: "예약 접수, 수강권 계산, 회비 정산. 매일 손으로 하던 계산을 없앱니다.",
  },
  {
    title: "알림과 리마인드",
    body: "미납, 재공지, 확인 요청. 사람이 계속 챙기던 알림을 자동으로 보냅니다.",
  },
];

const offers = [
  {
    title: "알림톡 · 메시지 자동화",
    price: "80만원 ~",
    body: "예약/주문 확인, 미납 리마인드, 놓친 메시지 대체 발송까지.",
  },
  {
    title: "예약 · 정산 자동화 시스템",
    price: "150만원 ~",
    body: "신청 접수부터 수강권 차감, 회비/매출 정산까지 한 번에 묶습니다.",
  },
  {
    title: "데이터 리포트 자동화",
    price: "100만원 ~",
    body: "공공 API, 크롤링, 엑셀 리포트, 정기 발송을 자동으로 돌립니다.",
  },
];

const mapLinks = [
  {
    title: "Services",
    href: "/services",
    body: "지금 가능한 자동화 상품을 3개로 정리했습니다.",
  },
  {
    title: "상담 신청",
    href: "/services#inquiry",
    body: "무엇을 없애고 싶은지 적어주시면 맞는 구조를 봅니다.",
  },
  {
    title: "Tour",
    href: "/jh308",
    body: "숙소/공간 안내 페이지. 다른 톤의 랜딩도 함께 확인할 수 있습니다.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero hero--split">
          <div className="container hero-inner hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">올해 Claude 도입해 자동화하기</p>
              <h1>반복 업무부터 없애고, 일할 시간을 돌려드립니다.</h1>
              <p className="hero-lead">
                회의록, 주간보고, 예약 정산, 알림 발송, 데이터 정리.
                <br />
                사람 손으로 하던 일을 작게, 빠르게, 바로 쓰게 바꿉니다.
              </p>
              <div className="hero-actions">
                <Link className="button" href="/services">
                  상품 보기
                </Link>
                <Link className="button button--ghost" href="/services#inquiry">
                  상담 신청
                </Link>
              </div>
            </div>

            <div className="hero-panel">
              <p className="panel-kicker">바로 줄어드는 것</p>
              <ul className="panel-list">
                <li>회의 후 다시 정리하는 시간</li>
                <li>매주 복붙하는 보고서</li>
                <li>예약/정산 실수와 누락</li>
              </ul>
              <p className="panel-note">예방을 파는 대신, 해결책을 먼저 보여드립니다.</p>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <p className="section-kicker">What gets better</p>
            <h2>어떤 제품인지보다, 무엇이 좋아지는지를 먼저 보여줍니다.</h2>
            <div className="cards compact-cards">
              {painPoints.map((item) => (
                <article key={item.title} className="card compact-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="apps" className="section section--alt">
          <div className="container">
            <p className="section-kicker">What we sell</p>
            <h2>선택지는 3개만. 바로 시작하기 쉽게.</h2>
            <div className="cards pricing-cards">
              {offers.map((item) => (
                <article key={item.title} className="card pricing-card">
                  <h3>{item.title}</h3>
                  <p className="price-tag">{item.price}</p>
                  <p>{item.body}</p>
                  <p className="card-footer">
                    <Link className="link" href="/services#packages">
                      이 상품 보기 →
                    </Link>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <p className="section-kicker">Proof</p>
            <h2>실제로 운영 중인 시스템만 기준으로 제안합니다.</h2>
            <div className="cards proof-cards">
              <article className="card proof-card">
                <h3>문제부터 잡습니다</h3>
                <p>예방보다 해결책이 더 잘 팔립니다. 그래서 불편한 지점부터 바로 없앱니다.</p>
              </article>
              <article className="card proof-card">
                <h3>선택지를 줄입니다</h3>
                <p>많이 보여주지 않습니다. 지금 필요한 것만 골라 바로 시작하게 만듭니다.</p>
              </article>
              <article className="card proof-card">
                <h3>바로 쓰게 만듭니다</h3>
                <p>설명보다 인도, 구경보다 적용. 현업에서 바로 돌아가야 가치가 생깁니다.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="map" className="section section--alt">
          <div className="container">
            <p className="section-kicker">Site map</p>
            <h2>어디서 시작할지 헷갈리면, 이 3개만 보면 됩니다.</h2>
            <div className="cards sitemap-grid">
              {mapLinks.map((item) => (
                <article key={item.title} className="card sitemap-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <p className="card-footer">
                    <Link className="link" href={item.href}>
                      열기 →
                    </Link>
                  </p>
                </article>
              ))}
            </div>
            <div className="cta-strip">
              <div>
                <strong>무엇을 없애고 싶으세요?</strong>
                <p>그 한 문장만 있으면, 맞는 자동화 구조를 같이 잡을 수 있습니다.</p>
              </div>
              <Link className="button" href="/services#inquiry">
                상담 남기기
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
