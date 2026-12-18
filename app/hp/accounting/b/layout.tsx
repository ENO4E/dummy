import Link from "next/link";
import { Cormorant_Garamond, Shippori_Mincho } from "next/font/google";
import s from "./b.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import { base } from "./parts";
import { office } from "../_shared/data";

const mincho = Shippori_Mincho({ weight: ["400", "500", "700"], subsets: ["latin"], preload: false, display: "swap" });
const garamond = Cormorant_Garamond({ weight: ["400", "500", "600"], style: ["normal", "italic"], subsets: ["latin"], variable: "--font-en" });

const nav = [
  { href: `${base}services/`, label: "業務のご案内" },
  { href: `${base}about/`, label: "事務所案内" },
  { href: `${base}#fee`, label: "顧問報酬" },
  { href: `${base}faq/`, label: "よくあるご質問" },
];

// B案 Navy Prestige の共通の枠（ヘッダー・ご相談の帯・フッター）。トップと下層ページで共有する
export default function BLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${mincho.className} ${garamond.variable}`}>
      <DemoBar industry="accounting" current="b" />

      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <span className={s.logoMark} aria-hidden="true">S</span>
          <span>
            {office.name}
            <small>{office.nameEn}</small>
          </span>
        </Link>
        <nav className={s.nav}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <a href="#contact" className={s.navCta}>ご相談予約</a>
        </nav>
      </header>

      {children}

      <section id="contact" className={s.cta}>
        <svg className={s.ctaLines} viewBox="0 0 400 400" aria-hidden="true">
          <rect x="20" y="20" width="360" height="360" />
          <rect x="50" y="50" width="300" height="300" />
        </svg>
        <Reveal variant="fade" className={s.ctaInner}>
          <p className={s.en}>Contact</p>
          <h2 className={s.ctaTitle}>初回のご相談は無料です</h2>
          <p>税務・会計のことなら、どうぞお気軽にご相談ください。</p>
          <p className={s.ctaTel}>
            <span>Tel</span>
            {office.tel}
          </p>
          <p className={s.ctaHours}>{office.hours}</p>
          <a href={`tel:${office.tel}`} className={s.btnGold}>お電話でご予約</a>
        </Reveal>
      </section>

      <footer className={s.footer}>
        <p className={s.footerLogo}>{office.name}</p>
        <nav className={s.footerNav}>
          <Link href={base}>トップ</Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <p>{office.address}</p>
        <p>TEL {office.tel}　／　{office.hours}</p>
        <p className={s.demo}>※デモ用の架空の会社です。掲載の名称・住所・電話番号・人物はすべて架空のものです。</p>
        <p className={s.copy}>© {office.nameEn}</p>
      </footer>
    </div>
  );
}
