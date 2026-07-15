export default function KakaoChatButton() {
  return (
    <a
      href="http://pf.kakao.com/_ctDAn/chat"
      target="_blank"
      rel="noopener noreferrer"
      className="kakao-chat-fab"
      aria-label="카카오톡 문의하기"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3C6.48 3 2 6.48 2 10.8c0 2.76 1.84 5.18 4.6 6.56-.2.74-.74 2.7-.85 3.12-.13.52.19.51.4.37.17-.11 2.65-1.8 3.72-2.53.69.1 1.4.16 2.13.16 5.52 0 10-3.48 10-7.68S17.52 3 12 3z" />
      </svg>
      카톡 상담
    </a>
  );
}
