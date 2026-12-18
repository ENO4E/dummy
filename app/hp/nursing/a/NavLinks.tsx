"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./a.module.css";

const items = [
  { href: "/hp/nursing/a/#about", label: "私たちについて" },
  { href: "/hp/nursing/a/services/", label: "できること" },
  { href: "/hp/nursing/a/about/", label: "ステーション案内" },
  { href: "/hp/nursing/a/#flow", label: "ご利用の流れ" },
];

// 今いるページのリンクに、細い下線を引いたままにする
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
        </Link>
      ))}
      <Link href="/hp/nursing/a/#recruit" className={s.navRecruit}>採用情報</Link>
    </nav>
  );
}
