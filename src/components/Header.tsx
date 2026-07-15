import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/">
          scnd.kr
        </Link>
        <nav className="nav">
          <Link href="/#about">About</Link>
          <Link href="/#apps">Apps</Link>
          <Link href="/services">Services</Link>
          <Link href="/services#inquiry">상담 신청</Link>
          <Link href="/jh308">Tour</Link>
        </nav>
      </div>
    </header>
  );
}
