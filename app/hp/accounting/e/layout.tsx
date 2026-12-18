import Link from "next/link";
import { JetBrains_Mono, Noto_Sans_JP, Space_Grotesk } from "next/font/google";
import s from "./e.module.css";
import DemoBar from "../../_shared/DemoBar";
import Illust from "../../_shared/Illust";
import Reveal from "../../_shared/Reveal";
import SpotLight from "./SpotLight";
import Scramble from "./Scramble";
import NavLinks from "./NavLinks";
import { office } from "../_shared/data";

const jp = Noto_Sans_JP({ weight: ["400", "500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });
const grotesk = Space_Grotesk({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap", variable: "--grotesk" });
const mono = JetBrains_Mono({ weight: ["400", "500", "700"], subsets: ["latin"], display: "swap", variable: "--mono" });

const base = "/hp/accounting/e/";
const nav = [
  { href: `${base}services/`, label: "Services" },
  { href: `${base}cases/`, label: "Cases" },
  { href: `${base}pricing/`, label: "Pricing" },
  { href: `${base}about/`, label: "About" },
  { href: `${base}insights/`, label: "Insights" },
  { href: `${base}faq/`, label: "FAQ" },
];

// 起動画面の表示行（デモ用）
const boot = [
  "> booting sorano_acct v2026.12 ...",
  "> loading ledger ............ OK",
  "> syncing bank feeds ........ OK",
  "> tax engine ready .......... OK",
  "> welcome.",
];

// E案 Data Dark の共通の枠。最初の表示時だけ起動画面を出し、ヘッダー・相談の帯・フッターを全ページで共有する
export default function ELayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${jp.className} ${grotesk.variable} ${mono.variable}`}>
      <div className={s.boot} aria-hidden="true">
        <div className={s.bootBox}>
          {boot.map((l, i) => (
            <p key={l} style={{ animationDelay: `${120 + i * 260}ms` }}>
              {l}
            </p>
          ))}
          <span className={s.bootBar}>
            <i />
          </span>
        </div>
      </div>
      <SpotLight />
      <span className={s.progress} aria-hidden="true" />
      <DemoBar industry="accounting" current="e" />

      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoMark} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            SORANO<b>/</b>ACCT
            <small>{office.name}</small>
          </span>
        </Link>
        <nav className={s.nav}>
          <NavLinks items={nav} />
          <a href="#contact" className={s.navCta}>
            <span className={s.live} aria-hidden="true" />
            相談する
          </a>
        </nav>
      </header>

      {children}

      <section id="contact" className={s.cta}>
        <Illust src="accounting/city" alt="" className={s.ctaBg} />
        <div className={s.grid} aria-hidden="true" />
        <Reveal variant="zoom" className={s.ctaInner}>
          <p className={s.secTag}>
            <Scramble text="> START_CONSULTATION" />
          </p>
          <h2 className={s.ctaTitle}>
            まずは<span className={s.grad}>30分</span>、
            <br />
            数字を一緒に見てみませんか。
          </h2>
          <p className={s.ctaLead}>初回相談は無料・オンライン対応。決算書や試算表をお持ちいただければ、その場で簡単な分析をお見せします。</p>
          <p className={s.ctaTel}>
            <small>TEL</small> {office.tel}
          </p>
          <p className={s.ctaHours}>{office.hours}</p>
          <div className={s.btns} style={{ justifyContent: "center" }}>
            <a href={`tel:${office.tel}`} className={s.btnNeon}>電話で相談する →</a>
            <Link href={`${base}pricing/`} className={s.btnGhost}>料金を試算する</Link>
          </div>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <div>
          <p className={s.footerLogo}>
            SORANO<b>/</b>ACCT
          </p>
          <p>{office.name}</p>
          <p>{office.address}</p>
          <p>
            TEL {office.tel}　{office.hours}
          </p>
        </div>
        <nav className={s.footerNav}>
          <Link href={base}>Top</Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={s.footerRight}>
          <p className={s.small}>※デモ用の架空の会社です。掲載の数値・料金・連絡先・人物はすべて例示です。</p>
          <p className={s.copy}>© {office.nameEn}</p>
        </div>
      </footer>
    </div>
  );
}
