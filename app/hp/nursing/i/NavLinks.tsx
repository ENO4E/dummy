"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./i.module.css";
import { sections } from "./toc";

// 目次のようなナビ。ページ番号が付き、ホバーで下線が伸びる
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {sections.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          <small>P.{it.no}</small>
          <span>{it.label}</span>
        </Link>
      ))}
      <Link href="/hp/nursing/recruit/" className={s.navRecruit}>
        <small>Recruit</small>
        <span>採用情報</span>
      </Link>
    </nav>
  );
}
