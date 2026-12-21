"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import s from "./j.module.css";

type Page = { href: string; no: string; en: string; label: string };

// 浮かぶガラスのヘッダー。今いるページに光る点、スマホではメニューを開閉する
export default function Header({ pages }: { pages: Page[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`${s.header} ${scrolled ? s.headerScrolled : ""}`}>
      <div className={s.headerInner}>
        <Link href="/hp/nursing/j/" className={s.logo}>
          <i className={s.logoDot} aria-hidden="true" />LUMINA<small>Home Nursing</small>
        </Link>
        <nav className={`${s.nav} ${open ? s.navOpen : ""}`} aria-label="メインナビ">
          {pages.map((p) => (
            <Link key={p.href} href={p.href} className={path === p.href ? s.navActive : undefined}>
              <span className={s.navNo}>{p.no}</span>
              <span className={s.navLabel}>{p.label}</span>
            </Link>
          ))}
          <Link href="/hp/nursing/recruit/" className={s.navRecruit}>採用情報 ↗</Link>
        </nav>
        <Link href="/hp/nursing/j/contact/" className={s.headerCta}>
          <span>相談する</span>
        </Link>
        <button
          type="button"
          className={`${s.menuBtn} ${open ? s.menuBtnOpen : ""}`}
          aria-expanded={open}
          aria-label="メニューを開閉"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
