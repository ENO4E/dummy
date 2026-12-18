"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./c.module.css";

const items = [
  { href: "/hp/nursing/c/services/", label: "できること" },
  { href: "/hp/nursing/c/about/", label: "ステーション" },
  { href: "/hp/nursing/c/stories/", label: "ストーリー" },
  { href: "/hp/nursing/c/#flow", label: "ご利用の流れ" },
];

// 今いるページのリンクに、あかり色の点をともす
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
        </Link>
      ))}
      <Link href="/hp/nursing/c/#recruit" className={s.navRecruit}>採用情報</Link>
    </nav>
  );
}
