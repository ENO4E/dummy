"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./e.module.css";

const items = [
  { href: "/hp/nursing/e/services/", no: "01", label: "サービス" },
  { href: "/hp/nursing/e/about/", no: "02", label: "ステーション" },
  { href: "/hp/nursing/e/staff/", no: "03", label: "スタッフ" },
  { href: "/hp/nursing/e/flow/", no: "04", label: "ご利用の流れ" },
  { href: "/hp/nursing/e/news/", no: "05", label: "お知らせ" },
  { href: "/hp/nursing/e/contact/", no: "06", label: "お問い合わせ" },
];

// ホバーで文字が下から入れ替わる。今いるページには青い四角を付ける
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          <span className={s.roll} data-t={`${it.no} ${it.label}`}>
            <span>{it.no} {it.label}</span>
          </span>
        </Link>
      ))}
      <Link href="/hp/nursing/recruit/" className={s.navRecruit}>
        <span className={s.roll} data-t="採用情報 ↗">
          <span>採用情報 ↘</span>
        </span>
      </Link>
    </nav>
  );
}
