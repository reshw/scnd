import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "카디오x클럽 개인정보처리방침",
  description:
    "안드로이드 앱 카디오x클럽(com.reshw.cardio)이 수집하는 개인정보의 항목, 이용 목적, 보관 기간 및 이용자의 권리를 안내합니다.",
};

const EFFECTIVE_DATE = "2026년 7월 21일";
const CONTACT_EMAIL = "reshw@naver.com";

export default function CardioAndPrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <p className="eyebrow">Privacy Policy</p>
            <h1>카디오x클럽 개인정보처리방침</h1>
            <p className="section-lead">
              안드로이드 앱 <strong>카디오x클럽</strong>(패키지명 com.reshw.cardio)이 수집·이용하는
              개인정보의 항목과 목적, 보관 기간, 이용자의 권리를 안내합니다.
            </p>
            <p className="section-note">시행일: {EFFECTIVE_DATE}</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>1. 수집하는 개인정보 항목</h2>
            <p>앱은 아래 정보를 수집합니다.</p>

            <h3>가. 계정 정보</h3>
            <ul className="feature-list">
              <li>이메일 주소</li>
              <li>닉네임(표시 이름)</li>
              <li>로그인 인증 토큰 및 소셜 로그인 제공자 정보</li>
            </ul>

            <h3>나. 운동 및 건강 정보 (구글 헬스 커넥트)</h3>
            <p>
              이용자가 구글 헬스 커넥트 권한을 직접 허용한 경우에 한해, 아래 운동 기록을 읽어옵니다.
            </p>
            <ul className="feature-list">
              <li>운동 세션 정보(운동 종류, 시작·종료 시각)</li>
              <li>이동 거리, 걸음 수, 상승 고도</li>
              <li>심박수, 이동 속도</li>
              <li>총 소모 칼로리</li>
              <li>운동 경로(GPS 위치 좌표)</li>
            </ul>

            <h3>다. 기기 정보</h3>
            <ul className="feature-list">
              <li>푸시 알림 발송을 위한 기기 토큰(FCM 등록 토큰)</li>
              <li>플랫폼 구분 값(Android)</li>
            </ul>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>2. 개인정보의 수집 및 이용 목적</h2>
            <ul className="feature-list">
              <li>회원 식별 및 로그인 상태 유지</li>
              <li>운동 기록의 조회·저장 및 통계 제공</li>
              <li>클럽 구성원 간 운동 기록 순위(랭킹) 제공</li>
              <li>운동 경로를 지도 형태로 표시</li>
              <li>운동 기록 동기화 결과 등 알림 발송</li>
            </ul>
            <p className="section-note">
              수집한 정보는 위 목적 범위 내에서만 이용하며, 광고 목적으로 이용하거나 제3자에게
              판매하지 않습니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>3. 구글 헬스 커넥트 데이터의 취급</h2>
            <ul className="feature-list">
              <li>
                구글 헬스 커넥트 데이터는 이용자가 앱 내에서 권한을 명시적으로 허용한 경우에만
                읽어옵니다.
              </li>
              <li>앱은 구글 헬스 커넥트 데이터를 읽기만 하며, 기록을 쓰거나 수정하지 않습니다.</li>
              <li>
                읽어온 운동 기록은 이용자 본인의 기록 조회와 클럽 랭킹 제공 목적으로만 사용합니다.
              </li>
              <li>구글 헬스 커넥트에서 얻은 데이터를 광고나 마케팅 목적으로 사용하지 않습니다.</li>
              <li>
                이용자는 안드로이드 기기의 구글 헬스 커넥트 설정에서 언제든지 접근 권한을 철회할 수
                있습니다.
              </li>
            </ul>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>4. 개인정보의 보관 및 처리 위탁</h2>
            <p>
              수집된 정보는 서비스 운영을 위해 아래 사업자의 인프라에 저장·처리됩니다. 전송 구간은
              HTTPS로 암호화됩니다.
            </p>
            <ul className="feature-list">
              <li>Supabase — 계정 정보 및 운동 기록 데이터베이스 보관</li>
              <li>Google Firebase Cloud Messaging — 푸시 알림 발송</li>
              <li>Vercel — 웹 서비스 호스팅</li>
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>5. 보유 및 이용 기간</h2>
            <ul className="feature-list">
              <li>회원 탈퇴 또는 데이터 삭제 요청 시 지체 없이 파기합니다.</li>
              <li>
                관계 법령에 따라 보존이 필요한 경우, 해당 법령에서 정한 기간 동안 보관 후
                파기합니다.
              </li>
            </ul>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>6. 이용자의 권리와 행사 방법</h2>
            <p>이용자는 언제든지 아래 권리를 행사할 수 있습니다.</p>
            <ul className="feature-list">
              <li>수집된 개인정보의 열람 및 정정 요청</li>
              <li>개인정보 삭제 및 계정 삭제 요청</li>
              <li>개인정보 처리 정지 요청</li>
              <li>구글 헬스 커넥트 접근 권한 철회(기기 설정에서 직접 가능)</li>
            </ul>
            <p>
              권리 행사는 아래 이메일로 요청해 주시면 확인 후 처리하며, 처리 결과를 회신해
              드립니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>7. 아동의 개인정보</h2>
            <p>
              본 서비스는 만 14세 미만 아동을 대상으로 하지 않으며, 만 14세 미만 아동의 개인정보를
              고의로 수집하지 않습니다.
            </p>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container">
            <h2>8. 개인정보 보호책임자 및 문의처</h2>
            <ul className="feature-list">
              <li>서비스명: 카디오x클럽 (com.reshw.cardio)</li>
              <li>
                문의: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>9. 방침의 변경</h2>
            <p>
              본 방침의 내용이 추가·삭제·수정되는 경우, 변경 사항을 본 페이지에 게시하고 시행일을
              갱신합니다.
            </p>
            <p className="section-note">시행일: {EFFECTIVE_DATE}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
