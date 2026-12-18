import type { ReactNode } from "react";
import Link from "next/link";
import { Bebas_Neue, Noto_Sans_JP, Oswald } from "next/font/google";
import s from "./e.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import Cursor from "./Cursor";
import Magnetic from "./Magnetic";
import Menu from "./Menu";
import Scramble from "./Scramble";
import ScrollProgress from "./ScrollProgress";
import { base, navItems, type NavKey } from "./nav";
import { company } from "../_shared/data";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-display" });
const oswald = Oswald({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--font-sub" });
const noto = Noto_Sans_JP({ weight: ["400", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

// ページ表示時の幕。トップは数字が 00→100 まで数え上がるローディング風、下層はページ名が横切る短いワイプ
function Intro({ word, long }: { word: string; long: boolean }) {
  return (
    <div className={`${s.intro} ${long ? s.introLong : s.introShort}`} aria-hidden="true">
      <div className={s.introTop} />
      <div className={s.introBottom} />
      <div className={s.introStage}>
        <p className={s.introWord}>{word}</p>
        {long && <p className={s.introCount} />}
        <span className={s.introBar} />
      </div>
    </div>
  );
}

// E案の全ページ共通：幕・DemoBar・カーソル・ヘッダー・問い合わせ・フッター
export default function Shell({ current, introWord, children }: { current: NavKey; introWord: string; children: ReactNode }) {
  return (
    <div className={`${s.site} ${noto.className} ${bebas.variable} ${oswald.variable}`}>
      <Intro word={introWord} long={current === "top"} />
      <DemoBar industry="construction" current="e" />
      <Cursor className={s.cursor} bigClass={s.cursorBig} />

      <header className={s.header}>
        <ScrollProgress className={s.progress} />
        <Link href={base} className={s.logo}>
          TERRACE<span>/</span>CONSTRUCTION
        </Link>
        <nav className={s.nav}>
          {navItems.slice(1).map((n) => (
            <Link key={n.key} href={n.href} className={n.key === current ? s.navOn : undefined} aria-current={n.key === current ? "page" : undefined}>
              <span data-text={n.en}>{n.en}</span>
            </Link>
          ))}
        </nav>
        <Magnetic className={s.mag}>
          <a href="#contact" className={s.headBtn}>CONTACT</a>
        </Magnetic>
        <Menu current={current} />
      </header>

      <main>{children}</main>

      <section id="contact" className={s.cta}>
        <Reveal variant="zoom">
          <p className={s.ctaBig}>
            LET&apos;S <span>BUILD.</span>
          </p>
          <p className={s.ctaLead}>工事のご相談・お見積りはお電話で。現場の担当者がお答えします。</p>
          <Magnetic className={s.mag} strength={0.25}>
            <a href={`tel:${company.tel}`} className={s.ctaTel} data-cursor>
              <small>TEL</small>
              {company.tel}
            </a>
          </Magnetic>
          <p className={s.ctaHours}>{company.hours}</p>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <nav className={s.footerNav}>
            {navItems.map((n) => (
              <Link key={n.key} href={n.href}>
                <span>{n.en}</span>
                <small>{n.ja}</small>
              </Link>
            ))}
          </nav>
          <div className={s.footerInfo}>
            <p>{company.name}</p>
            <p>{company.address}</p>
            <p>TEL {company.tel}　{company.hours}</p>
            <p>{company.license}</p>
          </div>
        </div>
        <p className={s.footerLogo}>TERRACE CONSTRUCTION</p>
        <p className={s.demoNote}>※デモ用の架空の会社です。社名・所在地・電話番号・実績・人物はすべて架空のものです。</p>
      </footer>
    </div>
  );
}

// 下層ページの見出し：巨大な英字が1行ずつワイプで現れ、背景に流れる文字帯
export function SubHero({ en, ja, lead, crumb }: { en: string; ja: string; lead: string; crumb: string }) {
  return (
    <section className={s.subHero}>
      <div className={s.subGlow} aria-hidden="true" />
      <p className={s.crumb}>
        <Link href={base}>HOME</Link>
        <span aria-hidden="true">/</span>
        {crumb}
      </p>
      <h1 className={s.subTitle}>
        {en.split(" ").map((w, i) => (
          <span key={w} className={s.subLine} style={{ animationDelay: `${0.75 + i * 0.15}s` }}>
            {w}
          </span>
        ))}
      </h1>
      <div className={s.subFoot}>
        <p className={s.subJa}>{ja}</p>
        <p className={s.subLead}>{lead}</p>
      </div>
      <div className={s.subMq} aria-hidden="true">
        <div className={s.mqTrack}>
          {[0, 1].map((k) => (
            <span key={k}>
              {[en, ja, en, ja].map((w, i) => (
                <em key={i}>{w}</em>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// 見出し（英字＋日本語）
export function H2({ en, ja }: { en: string; ja: string }) {
  return (
    <Reveal variant="zoom">
      <h2 className={s.h2}>
        <Scramble text={en} className={s.h2En} delay={200} />
        <span className={s.h2Ja}>{ja}</span>
      </h2>
    </Reveal>
  );
}
