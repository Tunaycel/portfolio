import Link from "next/link";
export function Header() {
  return (
    <header className="mast">
      <Link href="/" aria-label="Hüseyin Tunay Çelik, home">
        HTÇ
      </Link>
      <nav aria-label="Main navigation">
        <a href="/#work">Work</a>
        <a href="/#about">Experience</a>
        <a href="/#research">Thesis</a>
        <a href="/#contact">Contact</a>
      </nav>
      <Link href="/resume">CV</Link>
    </header>
  );
}
