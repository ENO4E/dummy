"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./b.module.css";

const items = [
  { href: "/hp/nursing/b/services/", label: "サービス" },
  { href: "/hp/nursing/b/about/", label: "ステーション" },
  { href: "/hp/nursing/b/staff/", label: "スタッフ" },
  { href: "/hp/nursing/b/#flow", label: "ご利用の流れ" },
];

// 今いるページのリンクを、白いピルで目立たせる
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
        </Link>
      ))}
      <Link href="/hp/nursing/b/#recruit" className={s.navRecruit}>採用情報</Link>
    </nav>
  );
}
