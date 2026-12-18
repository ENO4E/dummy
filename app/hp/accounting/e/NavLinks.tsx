"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./e.module.css";

// ヘッダーのナビ。いま開いているページに光る下線を付ける
export default function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname() ?? "";
  const here = path.endsWith("/") ? path : `${path}/`;
  return (
    <>
      {items.map((n) => (
        <Link key={n.href} href={n.href} className={here.startsWith(n.href) ? s.navOn : ""} aria-current={here.startsWith(n.href) ? "page" : undefined}>
          {n.label}
        </Link>
      ))}
    </>
  );
}
