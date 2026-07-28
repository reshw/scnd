import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "카디오x클럽 계정 삭제 안내",
  description:
    "안드로이드 앱 카디오x클럽(com.reshw.cardio)의 계정 및 관련 데이터 삭제 요청 방법과 삭제/보관되는 데이터 항목을 안내합니다.",
};

const EFFECTIVE_DATE = "2026년 7월 28일";
const CONTACT_EMAIL = "reshw@naver.com";

export default function CardioAndDeleteAccountPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <p className="eyebrow">Account Deletion</p>
            <h1>카디오x클럽 계정 삭제 안내</h1>
            <p className="section-lead">
              안드로이드 앱 <strong>카디오x클럽</strong>(패키지명 com.reshw.cardio, 개발자 reshw)의
              계정 및 관련 데이터 삭제를 요청하는 방법을 안내합니다.
            </p>
            <p className="section-note">시행일: {EFFECTIVE_DATE}</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>1. 계정 삭제 요청 방법</h2>
            <p>아래 이메일로 계정 삭제를 요청하시면 본인 확인 후 처리해 드립니다.</p>
            <ol className="feature-list">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("카디오x클럽 계정 삭제 요청")}`}>
                  {CONTACT_EMAIL}
                </a>
                로 이메일 발송 (제목: &ldquo;카디오x클럽 계정 삭제 요청&rdquo;)
              </li>
              <li>본문에 가입 시 사용한 소셜 로그인 계정(카카오) 및 가입 이메일 주소 기재</li>
              <li>본인 확인 후 영업일 기준 7일 이내 계정 및 관련 데이터 삭제 처리</li>
              <li>처리 완료 시 요청하신 이메일로 결과 회신</li>
            </ol>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>2. 삭제되는 데이터</h2>
            <p>계정 삭제 요청이 접수되면 아래 데이터를 지체 없이 파기합니다.</p>
            <ul className="feature-list">
              <li>계정 정보 — 이메일 주소, 닉네임(표시 이름), 로그인 인증 토큰</li>
              <li>
                운동 기록 데이터 — 구글 헬스 커넥트로부터 수집한 운동 세션, 이동 거리·걸음
                수·상승 고도, 심박수·이동 속도, 소모 칼로리, 운동 경로(GPS)
              </li>
              <li>클럽 활동 기록 — 클럽 가입 정보, 랭킹 관련 기록</li>
              <li>기기 정보 — 푸시 알림용 기기 토큰(FCM 등록 토큰)</li>
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>3. 보관되는 데이터 및 보관 기간</h2>
            <p>
              원칙적으로 요청 접수 후 전체 데이터를 즉시 파기하며, 별도로 보관하는 항목은 없습니다.
            </p>
            <ul className="feature-list">
              <li>
                다만 관계 법령에 따라 보존 의무가 발생하는 경우(예: 분쟁·민원 처리를 위한 최소한의
                기록)에 한해, 해당 법령에서 정한 기간 동안만 보관 후 파기합니다.
              </li>
              <li>보관 중인 데이터는 삭제 목적 외 다른 목적으로 이용하지 않습니다.</li>
            </ul>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>4. 문의처</h2>
            <ul className="feature-list">
              <li>서비스명: 카디오x클럽 (com.reshw.cardio)</li>
              <li>
                문의: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
            <p className="section-note">
              개인정보 처리에 관한 자세한 내용은{" "}
              <a href="/cardioand/privacy-policy">개인정보처리방침</a>을 참고해 주세요.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
