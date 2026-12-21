"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./f.module.css";

const items = [
  { href: "/hp/nursing/f/", label: "トップ" },
  { href: "/hp/nursing/f/services/", label: "サービス" },
  { href: "/hp/nursing/f/about/", label: "ステーション案内" },
];

// 今いるページのリンクに細い下線の目印を付ける
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav} aria-label="メインメニュー">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
        </Link>
      ))}
      <Link href="/hp/nursing/recruit/">採用情報</Link>
      <a href="#contact" className={s.navCta}>ご相談</a>
    </nav>
  );
}
