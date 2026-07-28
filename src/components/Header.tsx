import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/">
          scnd.kr
        </Link>
        <nav className="nav">
          <Link href="/#about">문제</Link>
          <Link href="/#apps">상품</Link>
          <Link href="/#map">사이트맵</Link>
          <Link href="/services">자세히 보기</Link>
          <Link href="/services#inquiry">상담</Link>
          <Link href="/jh308">Tour</Link>
          <Link href="/connect">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
