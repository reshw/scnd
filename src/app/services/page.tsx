import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "scnd.kr — 자동화 상품",
  description:
    "회의록, 예약 정산, 알림 발송, 데이터 리포트를 줄이는 실전 자동화 상품. 선택지는 3개로 정리했습니다.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero hero--split">
          <div className="container hero-inner hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">선택지는 3개만</p>
              <h1>바로 쓸 수 있는 자동화만 만듭니다.</h1>
              <p className="hero-lead">
                회의록, 예약 정산, 알림 발송, 데이터 정리.
                <br />
                지금 손으로 하는 일을 올해 안에 Claude로 바꾸고 싶다면 여기서 시작하세요.
              </p>
              <div className="hero-actions">
                <a className="button" href="#packages">
                  상품 보기
                </a>
                <a className="button button--ghost" href="#inquiry">
                  바로 상담
                </a>
              </div>
            </div>
            <div className="hero-panel">
              <p className="panel-kicker">이 페이지가 주는 것</p>
              <ul className="panel-list">
                <li>무엇을 해주는지 한눈에 보입니다</li>
                <li>가격과 범위가 짧게 정리됩니다</li>
                <li>상담까지 한 번에 이어집니다</li>
              </ul>
              <p className="panel-note">짧을수록 팔립니다. 선택지를 줄이고, 시작을 쉽게 만듭니다.</p>
            </div>
          </div>
        </section>

        <section id="packages" className="section">
          <div className="container">
            <p className="section-kicker">Packages</p>
            <h2>상품은 세 개만. 가장 많이 쓰는 것부터.</h2>
            <p className="section-lead">
              실제 운영 중인 시스템을 바탕으로 만들었습니다. 상담으로 범위를 맞추고,
              아래 금액은 시작 기준입니다.
            </p>
            <div className="cards pricing-cards">
              <article className="card pricing-card">
                <h3>알림톡 · 메시지 자동화</h3>
                <p className="price-tag">80만원 ~</p>
                <p className="price-sub">작업 기간 5~7일</p>
                <ul className="feature-list">
                  <li>예약/주문 확인 알림을 자동으로 보냅니다</li>
                  <li>미납·미확인 건을 다시 챙기게 만듭니다</li>
                  <li>발송 실패 시 대체 발송도 붙일 수 있습니다</li>
                </ul>
                <p className="card-footer">
                  <Link className="link" href="#inquiry">
                    이걸로 시작하기 →
                  </Link>
                </p>
              </article>

              <article className="card pricing-card">
                <h3>예약 · 정산 자동화 시스템</h3>
                <p className="price-tag">150만원 ~</p>
                <p className="price-sub">작업 기간 2~3주</p>
                <ul className="feature-list">
                  <li>온라인 예약/신청 접수와 현황판을 묶습니다</li>
                  <li>N빵·회비·매출 정산을 자동 계산합니다</li>
                  <li>운영 중인 라운지·요가원 사례를 바탕으로 합니다</li>
                </ul>
                <p className="card-footer">
                  <Link className="link" href="#inquiry">
                    이걸로 시작하기 →
                  </Link>
                </p>
              </article>

              <article className="card pricing-card">
                <h3>데이터 리포트 자동화</h3>
                <p className="price-tag">100만원 ~</p>
                <p className="price-sub">작업 기간 1~2주</p>
                <ul className="feature-list">
                  <li>공공 API나 웹페이지에서 필요한 값을 가져옵니다</li>
                  <li>엑셀 리포트와 정기 발송을 자동화합니다</li>
                  <li>국토교통부 API 같은 실전 연동 경험이 있습니다</li>
                </ul>
                <p className="card-footer">
                  <Link className="link" href="#inquiry">
                    이걸로 시작하기 →
                  </Link>
                </p>
              </article>
            </div>
            <div className="cta-strip">
              <div>
                <strong>상품에 없는 일도 가능합니다.</strong>
                <p>현재 반복하고 있는 업무를 적어주시면, 자동화 가능 여부와 범위를 바로 봅니다.</p>
              </div>
              <Link className="button" href="#inquiry">
                상담 남기기
              </Link>
            </div>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <p className="section-kicker">How it works</p>
            <h2>진행은 단순하게 갑니다.</h2>
            <ol className="flow-steps">
              <li>
                <span className="flow-num">1</span>
                <div>
                  <strong>상담 신청</strong>
                  <p>현재 반복 업무와 원하는 결과만 적어주세요.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">2</span>
                <div>
                  <strong>범위와 견적 확정</strong>
                  <p>카카오톡으로 필요한 것만 맞춥니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">3</span>
                <div>
                  <strong>계약금 결제</strong>
                  <p>확정 금액의 30%를 결제하고 작업을 시작합니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">4</span>
                <div>
                  <strong>개발과 중간 공유</strong>
                  <p>진행 상황은 중간중간 확인할 수 있게 공유합니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">5</span>
                <div>
                  <strong>검수와 인도</strong>
                  <p>완성본 확인 후 잔금을 결제하면 최종 인도됩니다.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section id="inquiry" className="section">
          <div className="container">
            <p className="section-kicker">Inquiry</p>
            <h2>무엇을 없애고 싶은지 한 줄로 남겨주세요.</h2>
            <p className="section-lead">확인 후 카카오톡 또는 이메일로 연락드립니다.</p>
            <InquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
