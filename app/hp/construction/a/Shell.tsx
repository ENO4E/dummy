import type { ReactNode } from "react";
import Link from "next/link";
import { Dela_Gothic_One, Oswald, Noto_Sans_JP } from "next/font/google";
import s from "./a.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import Illust from "../../_shared/Illust";
import { company } from "../_shared/data";

const dela = Dela_Gothic_One({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--font-dela" });
const oswald = Oswald({ weight: ["500", "700"], subsets: ["latin"], display: "swap", variable: "--font-oswald" });
const noto = Noto_Sans_JP({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

export const base = "/hp/construction/a/";

type NavKey = "top" | "services" | "company";

const navItems: { key: NavKey | "anchor"; href: string; label: string }[] = [
  { key: "top", href: base, label: "トップ" },
  { key: "services", href: `${base}services/`, label: "事業内容" },
  { key: "anchor", href: `${base}#works`, label: "施工実績" },
  { key: "anchor", href: `${base}#flow`, label: "工事の流れ" },
  { key: "company", href: `${base}company/`, label: "会社案内・アクセス" },
  { key: "anchor", href: `${base}#news`, label: "お知らせ" },
];

export function Stripe({ reverse = false }: { reverse?: boolean }) {
  return <div className={`${s.stripe} ${reverse ? s.stripeRev : ""}`} aria-hidden="true" />;
}

// A案の全ページ共通：DemoBar・ストライプ・ヘッダー・問い合わせ・フッター
export default function Shell({ current, children }: { current: NavKey; children: ReactNode }) {
  return (
    <div className={`${s.site} ${dela.variable} ${oswald.variable} ${noto.className}`}>
      <DemoBar industry="construction" current="a" />
      <Stripe />
      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoMark}>T</span>
          <span>
            <small>{company.nameEn}</small>
            {company.name}
          </span>
        </Link>
        <nav className={s.nav}>
          {navItems.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={n.key === current ? s.navOn : undefined} aria-current={n.key === current ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a href="#contact" className={s.headBtn}>お問い合わせ</a>
      </header>

      {children}

      <Stripe />
      <section id="contact" className={s.cta}>
        <Illust src="construction/team" alt="現場のチーム" className={s.ctaPhoto} />
        <div className={s.ctaInner}>
          <Reveal variant="zoom">
            <p className={s.ctaEn}>LET&apos;S BUILD TOGETHER</p>
            <h2 className={s.ctaTitle}>工事のご相談・お見積りは無料です</h2>
            <p className={s.ctaTel}>
              <span>TEL</span>
              {company.tel}
            </p>
            <p className={s.ctaHours}>{company.hours}</p>
            <a href={`tel:${company.tel}`} className={s.btnBlack}>電話で相談する →</a>
          </Reveal>
        </div>
      </section>
      <Stripe reverse />

      <footer className={s.footer}>
        <div className={s.footInner}>
          <div>
            <p className={s.footLogo}>{company.name}</p>
            <p>{company.address}</p>
            <p>TEL {company.tel}　{company.hours}</p>
          </div>
          <nav className={s.footNav}>
            {navItems.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </nav>
          <div>
            <p>創業 {company.founded}　社員 {company.staff}</p>
            <p>{company.license}</p>
          </div>
        </div>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・実績・人物はすべて架空のものです。</p>
      </footer>
    </div>
  );
}

// 下層ページの見出し：方眼の上に文字が叩きつけられ、回転灯が回る
export function SubHero({ no, en, title, lead, crumb }: { no: string; en: string; title: string; lead: string; crumb: string }) {
  return (
    <section className={s.subHero}>
      <div className={s.heroGrid} aria-hidden="true" />
      <div className={s.subBig} aria-hidden="true">{en}</div>
      <div className={s.subInner}>
        <p className={s.crumb}>
          <Link href={base}>TOP</Link>
          <span aria-hidden="true">▶</span>
          {crumb}
        </p>
        <p className={s.heroTag}><span>{no}</span> {en}</p>
        <h1 className={s.subTitle}>{title}</h1>
        <p className={s.heroLead}>{lead}</p>
      </div>
      <div className={s.beacon} aria-hidden="true">
        <span className={s.beaconLight} />
        <span className={s.beaconBase} />
      </div>
    </section>
  );
}

// 見出し（番号＋日本語＋英字）
export function H2({ no, title, en, tone }: { no: string; title: string; en: string; tone?: "dark" | "light" }) {
  const cls = tone === "dark" ? s.h2Dark : tone === "light" ? s.h2Light : "";
  return (
    <Reveal variant="left">
      <h2 className={`${s.h2} ${cls}`}><em>{no}</em>{title}<small>{en}</small></h2>
    </Reveal>
  );
}
