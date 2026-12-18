import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Cormorant_Garamond, Inter, Zen_Kaku_Gothic_New } from "next/font/google";
import s from "./b.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import { company } from "../_shared/data";

const inter = Inter({ weight: ["200", "300", "400"], subsets: ["latin"], display: "swap", variable: "--font-inter" });
const corm = Cormorant_Garamond({ weight: ["300", "400"], style: ["normal", "italic"], subsets: ["latin"], display: "swap", variable: "--font-corm" });
const zen = Zen_Kaku_Gothic_New({ weight: ["300", "400", "500"], subsets: ["latin"], preload: false, display: "swap" });

export const base = "/hp/construction/b/";

type NavKey = "top" | "company" | "services" | "works";

const navItems: { key: NavKey | "anchor"; href: string; label: string; ja: string }[] = [
  { key: "top", href: base, label: "Home", ja: "トップ" },
  { key: "company", href: `${base}company/`, label: "About", ja: "会社案内" },
  { key: "services", href: `${base}services/`, label: "Services", ja: "事業内容" },
  { key: "works", href: `${base}works/`, label: "Works", ja: "施工実績" },
  { key: "anchor", href: `${base}#process`, label: "Process", ja: "流れ" },
  { key: "anchor", href: `${base}#news`, label: "News", ja: "お知らせ" },
];

// B案の全ページ共通：DemoBar・方眼・ヘッダー・問い合わせ・フッター
export default function Shell({ current, children }: { current: NavKey; children: ReactNode }) {
  return (
    <div className={`${s.site} ${inter.variable} ${corm.variable} ${zen.className}`}>
      <DemoBar industry="construction" current="b" />
      <div className={s.grid} aria-hidden="true" />

      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoEn}>Terrace</span>
          <span className={s.logoJa}>{company.name}</span>
        </Link>
        <nav className={s.nav}>
          {navItems.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={n.key === current ? s.navOn : undefined} aria-current={n.key === current ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a href="#contact" className={s.headBtn}>Contact</a>
      </header>

      {children}

      <section id="contact" className={s.contact}>
        <Reveal variant="fade">
          <p className={s.num}>Contact</p>
          <h2 className={s.contactTitle}>Let&apos;s draw the first line.</h2>
          <p className={s.body}>計画の初期段階からご相談ください。敷地の確認、概算、工程の検討をお手伝いします。</p>
          <p className={s.tel}>{company.tel}</p>
          <p className={s.hours}>{company.hours}</p>
          <a href={`tel:${company.tel}`} className={s.btn}>電話で相談する</a>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div className={s.footRow}>
          <p className={s.logoEn}>Terrace</p>
          <nav className={s.footNav}>
            {navItems.map((n) => (
              <Link key={n.href} href={n.href}>
                <span>{n.label}</span>
                <small>{n.ja}</small>
              </Link>
            ))}
          </nav>
        </div>
        <p className={s.footInfo}>{company.name}　{company.address}　TEL {company.tel}</p>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・実績・人物はすべて架空のものです。</p>
      </footer>
    </div>
  );
}

// 下層ページの見出し：細い線の図面が引かれ、英字の題がゆっくり現れる
export function SubHero({ no, en, title, lead, crumb, lines }: { no: string; en: string; title: string; lead: string; crumb: string; lines: string[] }) {
  return (
    <section className={s.subHero}>
      <div className={s.subText}>
        <p className={s.crumb}>
          <Link href={base}>Home</Link>
          <span aria-hidden="true">—</span>
          {crumb}
        </p>
        <p className={s.label}>{no} / {en}</p>
        <h1 className={s.subTitle}>{en}</h1>
        <p className={s.subJa}>{title}</p>
        <p className={s.heroLead}>{lead}</p>
      </div>
      <div className={s.subDraw}>
        <svg viewBox="0 0 400 260" className={s.drawing} aria-hidden="true">
          {lines.map((d, i) => (
            <path key={i} d={d} pathLength={1} className={s.draw} style={{ "--d": `${0.2 + i * 0.22}s` } as CSSProperties} />
          ))}
        </svg>
        <p className={s.drawCap}>{en.toUpperCase()} — S=1:100</p>
      </div>
    </section>
  );
}

// セクション見出し
export function Head({ no, en, title }: { no: string; en: string; title: string }) {
  return (
    <>
      <Reveal variant="fade"><p className={s.num}>{no} / {en}</p></Reveal>
      <Reveal variant="up"><h2 className={s.h2}>{title}</h2></Reveal>
    </>
  );
}
