import type { ReactNode } from "react";
import Link from "next/link";
import { BIZ_UDPGothic, Inter } from "next/font/google";
import s from "./d.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import RoadProgress from "./RoadProgress";
import { company } from "../_shared/data";

const biz = BIZ_UDPGothic({ weight: ["400", "700"], subsets: ["latin"], preload: false, display: "swap" });
const inter = Inter({ weight: ["500", "700", "800"], subsets: ["latin"], display: "swap", variable: "--font-num" });

export const base = "/hp/construction/d/";

type NavKey = "top" | "services" | "works" | "safety" | "company";

const navItems: { key: NavKey; href: string; label: string }[] = [
  { key: "top", href: base, label: "トップ" },
  { key: "services", href: `${base}services/`, label: "事業内容" },
  { key: "works", href: `${base}works/`, label: "施工実績" },
  { key: "safety", href: `${base}safety/`, label: "安全・品質" },
  { key: "company", href: `${base}company/`, label: "会社概要・アクセス" },
];

// D案の全ページ共通：DemoBar・ヘッダー・問い合わせ帯・フッター
export default function Shell({ current, children }: { current: NavKey; children: ReactNode }) {
  return (
    <div className={`${s.site} ${biz.className} ${inter.variable}`}>
      <DemoBar industry="construction" current="d" />

      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoMark} aria-hidden="true">T</span>
          <span>
            <small>{company.nameEn}</small>
            {company.name}
          </span>
        </Link>
        <nav className={s.nav}>
          {navItems.map((n) => (
            <Link key={n.href} href={n.href} className={n.key === current ? s.navOn : undefined} aria-current={n.key === current ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a href="#contact" className={s.headBtn}>お問い合わせ</a>
        <RoadProgress className={s.roadBar} truckClass={s.truck} />
      </header>

      {children}

      <section id="contact" className={s.cta}>
        <div className={s.ctaStripes} aria-hidden="true" />
        <Reveal variant="zoom" className={s.ctaInner}>
          <p className={`${s.eyebrow} ${s.eyebrowLight}`}>CONTACT</p>
          <h2 className={s.ctaTitle}>工事のご相談・お見積りはお気軽に</h2>
          <p className={s.ctaTel}>
            <span>TEL</span>
            {company.tel}
          </p>
          <p className={s.ctaHours}>{company.hours}</p>
          <a href={`tel:${company.tel}`} className={s.btnWhite}>電話で相談する</a>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div className={s.footerInner}>
          <div>
            <p className={s.footerName}>{company.name}</p>
            <p>{company.address}</p>
            <p>TEL {company.tel}</p>
          </div>
          <nav className={s.footNav}>
            {navItems.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
            <Link href={`${base}#news`}>お知らせ</Link>
          </nav>
          <div>
            <p>創業 {company.founded}</p>
            <p>{company.license}</p>
          </div>
        </div>
        <p className={s.demoNote}>※デモ用の架空の会社です。社名・所在地・電話番号・実績はすべて架空のものです。</p>
      </footer>
    </div>
  );
}

// 下層ページ共通の見出し（斜めパネルがスライドインする）
export function SubHero({ en, title, lead, crumb }: { en: string; title: string; lead: string; crumb: string }) {
  return (
    <section className={s.subHero}>
      <div className={s.panelA} aria-hidden="true" />
      <div className={s.panelB} aria-hidden="true" />
      <div className={s.panelC} aria-hidden="true" />
      <div className={s.subHeroInner}>
        <p className={s.crumb}>
          <Link href={base}>トップ</Link> / {crumb}
        </p>
        <p className={`${s.eyebrow} ${s.eyebrowLight}`}>{en}</p>
        <h1 className={s.subTitle}>{title}</h1>
        <p className={s.subLead}>{lead}</p>
      </div>
      <svg className={s.subRoad} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <rect width="1200" height="60" className={s.roadBody} />
        <line x1="0" y1="30" x2="1200" y2="30" className={s.roadDashH} />
      </svg>
    </section>
  );
}
