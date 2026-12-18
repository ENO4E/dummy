"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import s from "./e.module.css";
import { navItems, type NavKey } from "./nav";

// スマホ用の全画面メニュー。開くと大きな英字のリンクが順に滑り込む
export default function Menu({ current }: { current: NavKey }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`${s.menuBtn} ${open ? s.menuBtnOpen : ""}`}
        aria-expanded={open}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
      <div className={`${s.menu} ${open ? s.menuOpen : ""}`} aria-hidden={!open}>
        <nav className={s.menuNav}>
          {navItems.map((n, i) => (
            <Link
              key={n.key}
              href={n.href}
              tabIndex={open ? 0 : -1}
              className={n.key === current ? s.menuOn : undefined}
              style={{ transitionDelay: open ? `${0.12 + i * 0.06}s` : "0s" }}
              onClick={() => setOpen(false)}
            >
              <span>{n.en}</span>
              <small>{n.ja}</small>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
