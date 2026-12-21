"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./g.module.css";

const items = [
  { href: "/hp/nursing/g/services/", label: "サービス" },
  { href: "/hp/nursing/g/staff/", label: "スタッフ" },
  { href: "/hp/nursing/g/about/", label: "ステーション案内" },
  { href: "/hp/nursing/recruit/", label: "採用情報" },
];

// 今いるページのリンクを、ぷっくりしたピルで示す
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav} aria-label="メインメニュー">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
        </Link>
      ))}
      <a href="#contact" className={s.navCta}>相談する</a>
    </nav>
  );
}
