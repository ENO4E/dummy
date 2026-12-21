import Link from "next/link";
import { Caveat, Klee_One, Yomogi } from "next/font/google";
import s from "./h.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { Filters, paperTexture } from "./parts";
import { station } from "../_shared/data";

const klee = Klee_One({ weight: ["400", "600"], subsets: ["latin"], preload: false, display: "swap", variable: "--f-body" });
const yomogi = Yomogi({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--f-hand" });
const caveat = Caveat({ weight: ["500", "700"], subsets: ["latin"], display: "swap", variable: "--f-en" });

// H案（トップ・できること・ものがたり・わたしたち）に共通のヘッダーとフッター
export default function DesignHLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${s.site} ${klee.variable} ${yomogi.variable} ${caveat.variable}`}
      style={{ backgroundImage: paperTexture }}
    >
      <Filters />
      <DemoBar current="h" />
      <header className={s.header}>
        <Link href="/hp/nursing/h/" className={s.logo}>
          <span className={s.logoDot} aria-hidden="true" style={{ filter: "url(#hBleed)" }} />
          ルミナ
          <small>訪問看護ステーション</small>
        </Link>
        <NavLinks />
      </header>
      {children}
      <footer className={s.footer}>
        <svg className={s.footerEdge} viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 V18 C 120 6, 220 30, 360 16 S 600 4, 760 20 S 1040 30, 1200 12 V40 Z" />
        </svg>
        <div className={s.footerInner}>
          <div>
            <p className={s.footerLogo}>ルミナ訪問看護ステーション</p>
            <p className={s.footerEn}>LUMINA Home Nursing</p>
            <p>{station.address}</p>
            <p>TEL {station.tel}　{station.hours}</p>
            <p>訪問エリア：{station.area}</p>
          </div>
          <nav className={s.footerNav}>
            <Link href="/hp/nursing/h/">トップ</Link>
            <Link href="/hp/nursing/h/services/">できること</Link>
            <Link href="/hp/nursing/h/stories/">ものがたり</Link>
            <Link href="/hp/nursing/h/about/">わたしたち</Link>
            <Link href="/hp/nursing/h/#flow">ご利用の流れ</Link>
            <Link href="/hp/nursing/h/#news">お知らせ</Link>
            <Link href="/hp/nursing/recruit/">採用情報</Link>
          </nav>
        </div>
        <p className={s.footerNote}>※デモ用の架空の事業所です。人物はすべて写実寄りのイラスト（架空の人物）です。</p>
      </footer>
    </div>
  );
}
