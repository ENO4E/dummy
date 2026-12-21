"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./h.module.css";

const items = [
  { href: "/hp/nursing/h/services/", label: "できること" },
  { href: "/hp/nursing/h/stories/", label: "ものがたり" },
  { href: "/hp/nursing/h/about/", label: "わたしたち" },
  { href: "/hp/nursing/h/#flow", label: "ご利用の流れ" },
  { href: "/hp/nursing/recruit/", label: "採用情報" },
];

// ホバーで筆の線が引かれる。今いるページの線は引いたままにする
export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className={s.nav}>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={path === it.href ? s.navActive : undefined}>
          {it.label}
          <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 8 C 20 3, 40 10, 60 6 S 90 4, 98 7" pathLength={1} />
          </svg>
        </Link>
      ))}
      <Link href="/hp/nursing/h/#contact" className={s.navCta}>ご相談</Link>
    </nav>
  );
}
