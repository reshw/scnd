import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "scnd.kr — 자동화 컨설팅 & 개발 상품",
  description:
    "예약/정산 자동화, 알림톡 연동, 공공데이터·크롤링 리포트 자동화. 소상공인·1인 사업자를 위한 실전 자동화 컨설팅.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <h1>반복 업무, 자동화로 없애드립니다</h1>
            <p>
              예약·정산·알림 발송·데이터 조회. 매일 손으로 하던 일을
              <br />
              실제로 운영 중인 시스템 경험으로 자동화해드립니다.
            </p>
            <p className="hero-cta">
              <a className="button" href="#packages">
                상품 보기
              </a>
            </p>
          </div>
        </section>

        <section id="packages" className="section">
          <div className="container">
            <h2>상품</h2>
            <p className="section-lead">
              모두 실제로 만들어 운영 중인 시스템을 바탕으로 합니다. 스코프는 상담 후
              확정하며, 아래는 기준가입니다.
            </p>
            <div className="cards pricing-cards">
              <article className="card pricing-card">
                <h3>알림톡 · 메시지 자동화</h3>
                <p className="price-tag">80만원 ~</p>
                <p className="price-sub">작업 기간 5~7일</p>
                <ul className="feature-list">
                  <li>예약/주문 확인 카카오 알림톡 자동 발송</li>
                  <li>NHN Cloud / 알리고 연동 및 템플릿 등록 지원</li>
                  <li>미납·미확인 건 자동 리마인드</li>
                  <li>발송 실패 시 SMS 대체 발송(선택)</li>
                </ul>
                <p className="card-footer">
                  <a className="link" href="#inquiry">
                    이 상품으로 상담 신청 →
                  </a>
                </p>
              </article>

              <article className="card pricing-card">
                <h3>예약 · 정산 자동화 시스템</h3>
                <p className="price-tag">150만원 ~</p>
                <p className="price-sub">작업 기간 2~3주</p>
                <ul className="feature-list">
                  <li>온라인 예약/신청 접수 + 실시간 현황판</li>
                  <li>N빵·회비·매출 정산 자동 계산</li>
                  <li>카카오 로그인 연동</li>
                  <li>운영 중인 라운지·요가원·동호회 시스템 기반</li>
                </ul>
                <p className="card-footer">
                  <a className="link" href="#inquiry">
                    이 상품으로 상담 신청 →
                  </a>
                </p>
              </article>

              <article className="card pricing-card">
                <h3>데이터 리포트 자동화</h3>
                <p className="price-tag">100만원 ~</p>
                <p className="price-sub">작업 기간 1~2주</p>
                <ul className="feature-list">
                  <li>공공데이터포털 · 정부 API 연동 조회 자동화</li>
                  <li>웹사이트/게시판 정기 크롤링 → 엑셀 리포트</li>
                  <li>정기 발송(이메일/알림) 파이프라인 구성</li>
                  <li>국토교통부 API 등 실전 연동 경험 보유</li>
                </ul>
                <p className="card-footer">
                  <a className="link" href="#inquiry">
                    이 상품으로 상담 신청 →
                  </a>
                </p>
              </article>
            </div>
            <p className="section-note">
              위 상품에 없는 자동화도 가능합니다. 상담에서 현재 반복하고 계신 업무를
              말씀해주시면 자동화 가능 여부와 견적을 드립니다.
            </p>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>진행 순서</h2>
            <ol className="flow-steps">
              <li>
                <span className="flow-num">1</span>
                <div>
                  <strong>상담 신청</strong>
                  <p>아래 폼으로 현재 반복 업무와 원하는 결과를 알려주세요. 1~2일 내 답변드립니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">2</span>
                <div>
                  <strong>스코프 · 견적 확정</strong>
                  <p>카카오톡으로 요구사항을 조율하고 최종 작업 범위와 금액을 확정합니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">3</span>
                <div>
                  <strong>계약금 결제 (카카오페이 · 네이버페이)</strong>
                  <p>확정 금액의 30%를 계약금으로 결제 후 작업을 시작합니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">4</span>
                <div>
                  <strong>개발 진행 &amp; 중간 공유</strong>
                  <p>진행 상황을 중간중간 카카오톡으로 공유하며 진행합니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">5</span>
                <div>
                  <strong>검수 &amp; 잔금 결제</strong>
                  <p>완성본 확인 후 잔금(70%)을 결제하시면 최종 인도됩니다.</p>
                </div>
              </li>
              <li>
                <span className="flow-num">6</span>
                <div>
                  <strong>세금계산서 발행</strong>
                  <p>사업자 고객은 요청 시 세금계산서를 발행해드립니다.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section id="inquiry" className="section">
          <div className="container">
            <h2>상담 신청</h2>
            <p className="section-lead">
              아래 정보를 남겨주시면 확인 후 카카오톡 또는 이메일로 연락드립니다.
            </p>
            <InquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
