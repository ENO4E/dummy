import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { M_PLUS_Rounded_1c, Zen_Maru_Gothic } from "next/font/google";
import s from "./c.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import Illust from "../../_shared/Illust";
import { company } from "../_shared/data";

const rounded = M_PLUS_Rounded_1c({ weight: ["400", "500", "700", "800"], subsets: ["latin"], preload: false, display: "swap", variable: "--font-rounded" });
const maru = Zen_Maru_Gothic({ weight: ["400", "500", "700"], subsets: ["latin"], preload: false, display: "swap" });

export const base = "/hp/construction/c/";

type NavKey = "top" | "services" | "works" | "company";

const navItems: { key: NavKey | "anchor"; href: string; label: string }[] = [
  { key: "top", href: base, label: "トップ" },
  { key: "services", href: `${base}services/`, label: "できること" },
  { key: "works", href: `${base}works/`, label: "施工例・お客様の声" },
  { key: "anchor", href: `${base}#flow`, label: "家づくりの流れ" },
  { key: "company", href: `${base}company/`, label: "会社案内" },
  { key: "anchor", href: `${base}#news`, label: "おしらせ" },
];

const leafSet = [
  { left: "6%", dur: "13s", delay: "0s", size: 26, color: "#2f7d73" },
  { left: "22%", dur: "17s", delay: "-6s", size: 20, color: "#5aa69b" },
  { left: "41%", dur: "15s", delay: "-2s", size: 30, color: "#1f5f5b" },
  { left: "58%", dur: "19s", delay: "-11s", size: 22, color: "#2f7d73" },
  { left: "74%", dur: "14s", delay: "-4s", size: 28, color: "#7fb8c4" },
  { left: "90%", dur: "18s", delay: "-9s", size: 20, color: "#5aa69b" },
];

function Leaf({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2 C 34 10 36 26 20 38 C 4 26 6 10 20 2 Z" fill={color} />
      <path d="M20 6 V36 M20 16 L28 11 M20 23 L12 17 M20 29 L27 24" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// 舞い落ちる葉
export function Leaves() {
  return (
    <div className={s.leaves} aria-hidden="true">
      {leafSet.map((l, i) => (
        <span key={i} className={s.leaf} style={{ left: l.left, width: l.size, height: l.size, "--dur": l.dur, "--delay": l.delay } as CSSProperties}>
          <Leaf color={l.color} />
        </span>
      ))}
    </div>
  );
}

// 丘の区切り
export function Hill({ fill, top = false }: { fill: string; top?: boolean }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={s.hill} style={top ? { transform: "scaleY(-1)" } : undefined} aria-hidden="true">
      <path d="M0 60 C 200 10 380 10 560 50 S 900 100 1100 40 S 1340 20 1440 50 V90 H0 Z" fill={fill} />
    </svg>
  );
}

// C案の全ページ共通：DemoBar・ヘッダー・問い合わせ・フッター
export default function Shell({ current, children }: { current: NavKey; children: ReactNode }) {
  return (
    <div className={`${s.site} ${rounded.variable} ${maru.className}`}>
      <DemoBar industry="construction" current="c" />

      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoHouse} aria-hidden="true">
            <svg viewBox="0 0 40 40"><path d="M4 20 L20 6 L36 20 V36 H4 Z" /><path d="M16 36 V26 H24 V36" /></svg>
          </span>
          <span>
            <small>森と暮らす家づくり</small>
            テラス建設
          </span>
        </Link>
        <nav className={s.nav}>
          {navItems.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={n.key === current ? s.navOn : undefined} aria-current={n.key === current ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a href="#contact" className={s.headBtn}>見学会・ご相談</a>
      </header>

      {children}

      <Hill fill="#2f7d73" />
      <section id="contact" className={s.cta}>
        <div className={s.ctaInner}>
          <Reveal variant="zoom">
            <p className={s.ctaSub}>まずはお気軽に</p>
            <h2 className={s.ctaTitle}>家づくりのこと、<br />お茶でも飲みながら話しませんか。</h2>
            <p className={s.ctaText}>構造見学会・完成見学会を毎月ひらいています。土地探しやリフォームのご相談もどうぞ。</p>
            <p className={s.ctaTel}>☎ {company.tel}</p>
            <p className={s.ctaHours}>{company.hours}</p>
            <a href={`tel:${company.tel}`} className={s.btnWood}>電話で予約する</a>
          </Reveal>
        </div>
      </section>

      <footer className={s.footer}>
        <nav className={s.footNav}>
          {navItems.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <p className={s.footName}>{company.name}</p>
        <p>{company.address}　TEL {company.tel}</p>
        <p>{company.license}</p>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の会社名・住所・電話番号・施工例・人物はすべて架空のものです。</p>
      </footer>
    </div>
  );
}

// 下層ページの見出し：葉が舞う中で題が弾んで現れ、写真の枠がゆっくり形を変える
export function SubHero({ en, title, lead, crumb, img }: { en: string; title: string; lead: string; crumb: string; img: string }) {
  return (
    <>
      <section className={s.subHero}>
        <Leaves />
        <div className={s.subText}>
          <p className={s.crumb}>
            <Link href={base}>トップ</Link>
            <span aria-hidden="true">›</span>
            {crumb}
          </p>
          <p className={s.subEn}>{en}</p>
          <h1 className={s.subTitle}>
            {Array.from(title).map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.1 + i * 0.06}s` }}>{ch}</span>
            ))}
          </h1>
          <p className={s.heroLead}>{lead}</p>
        </div>
        <div className={s.subArt}>
          <div className={s.blobBack} aria-hidden="true" />
          <Illust src={`construction/${img}`} alt="" className={s.subPhoto} />
        </div>
      </section>
      <Hill fill="#e5e9ec" />
    </>
  );
}

// 見出し
export function H2({ en, title, align = "center", light = false }: { en: string; title: ReactNode; align?: "center" | "left"; light?: boolean }) {
  return (
    <Reveal>
      <h2 className={`${s.h2} ${align === "left" ? s.h2Left : ""} ${light ? s.h2Light : ""}`}>
        <small>{en}</small>
        {title}
      </h2>
    </Reveal>
  );
}
