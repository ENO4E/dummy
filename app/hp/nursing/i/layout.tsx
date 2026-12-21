import Link from "next/link";
import { Bodoni_Moda, Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from "next/font/google";
import s from "./i.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import Progress from "./Progress";
import { sections } from "./toc";
import { station } from "../_shared/data";

const mincho = Shippori_Mincho_B1({ weight: ["500", "700", "800"], subsets: ["latin"], preload: false, display: "swap", variable: "--f-mincho" });
const gothic = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], preload: false, display: "swap", variable: "--f-gothic" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--f-bodoni" });

// I案（トップ・できること・ひと・ものがたり・ステーション）に共通のヘッダーとフッター
export default function DesignILayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${mincho.variable} ${gothic.variable} ${bodoni.variable}`}>
      <DemoBar current="i" />
      <header className={s.header}>
        <p className={s.issue}>
          <span>Vol.12</span>
          <span>Winter 2026</span>
          <span className={s.issueHide}>The journal of home nursing</span>
        </p>
        <Link href="/hp/nursing/i/" className={s.logo}>
          LUMINA<small>ルミナ訪問看護ステーション</small>
        </Link>
        <NavLinks />
        <Progress />
      </header>
      {children}
      <footer className={s.footer}>
        <div className={s.footerTop}>
          <p className={s.footerLogo}>LUMINA</p>
          <p className={s.footerTag}>The journal of home nursing — Vol.12 Winter 2026</p>
        </div>
        <div className={s.footerGrid}>
          <nav className={s.footerToc}>
            <p className={s.kicker}>Contents</p>
            <Link href="/hp/nursing/i/"><span>P.01</span>表紙（トップ）</Link>
            {sections.map((it) => (
              <Link key={it.href} href={it.href}><span>P.{it.no}</span>{it.label}</Link>
            ))}
            <Link href="/hp/nursing/recruit/"><span>P.46</span>採用情報</Link>
          </nav>
          <div>
            <p className={s.kicker}>Publisher</p>
            <p>{station.name}</p>
            <p>{station.address}</p>
            <p>TEL {station.tel}</p>
            <p>{station.hours}</p>
          </div>
        </div>
        <p className={s.footerNote}>※デモ用の架空の事業所です。誌面の人物はすべて写実寄りのイラスト（架空の人物）です。</p>
      </footer>
    </div>
  );
}
