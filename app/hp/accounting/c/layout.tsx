import Link from "next/link";
import { Inter, Space_Grotesk, Zen_Kaku_Gothic_New } from "next/font/google";
import s from "./c.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import { base } from "./parts";
import { office } from "../_shared/data";

const grotesk = Space_Grotesk({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const zen = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

const nav = [
  { href: `${base}services/`, label: "Services" },
  { href: `${base}startup/`, label: "Startup" },
  { href: `${base}about/`, label: "Team" },
  { href: `${base}#pricing`, label: "Pricing" },
];

// C案 Startup Gradient の共通の枠（オーロラの背景・ヘッダー・CTA・フッター）。トップと下層ページで共有する
export default function CLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${zen.className} ${grotesk.variable} ${inter.variable}`}>
      <DemoBar industry="accounting" current="c" />

      <div className={s.aurora} aria-hidden="true">
        <span className={s.blob1} />
        <span className={s.blob2} />
        <span className={s.blob3} />
      </div>

      <header className={s.header}>
        <span className={s.progress} aria-hidden="true" />
        <Link href={base} className={s.logo}>
          <span className={s.logoMark} aria-hidden="true" />
          <span>
            SORANO<em>.tax</em>
            <small>{office.name}</small>
          </span>
        </Link>
        <nav className={s.nav}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <a href="#contact" className={s.btnGrad}>無料で相談する</a>
        </nav>
      </header>

      {children}

      <section id="contact" className={s.cta}>
        <Reveal variant="zoom" className={s.ctaBox}>
          <span className={s.ctaShine} aria-hidden="true" />
          <h2>さあ、はじめよう。</h2>
          <p>初回30分のオンライン相談は無料。設立前のご相談も歓迎です。</p>
          <div className={s.ctaBtns}>
            <a href={`tel:${office.tel}`} className={s.btnWhite}>電話で相談を予約する</a>
            <span className={s.ctaTel}>TEL {office.tel}</span>
          </div>
          <p className={s.ctaHours}>{office.hours}</p>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <p className={s.footLogo}>SORANO<em>.tax</em></p>
        <nav className={s.footNav}>
          <Link href={base}>Home</Link>
          <Link href={`${base}services/`}>サービス詳細</Link>
          <Link href={`${base}startup/`}>創業支援プログラム</Link>
          <Link href={`${base}about/`}>チーム・事務所</Link>
        </nav>
        <p>{office.name}　{office.address}</p>
        <p className={s.demo}>※デモ用の架空の会社です。名称・住所・電話番号・数値はすべて架空のものです。</p>
      </footer>
    </div>
  );
}
