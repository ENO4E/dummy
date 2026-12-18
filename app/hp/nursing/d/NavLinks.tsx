"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./d.module.css";

const items = [
  { href: "/hp/nursing/d/services/", label: "できること" },
  { href: "/hp/nursing/d/about/", label: "ステーション案内" },
  { href: "/hp/nursing/d/staff/", label: "なかまたち" },
  { href: "/hp/nursing/d/flow/", label: "ご利用の流れ" },
];

// 今いるページのリンクに、ぷっくりした目印を付ける
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
        </Link>
      ))}
      <Link href="/hp/nursing/recruit/" className={s.navRecruit}>採用情報</Link>
    </nav>
  );
}
