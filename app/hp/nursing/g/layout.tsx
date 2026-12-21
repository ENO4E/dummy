import Link from "next/link";
import { Fredoka, M_PLUS_Rounded_1c } from "next/font/google";
import s from "./g.module.css";
import DemoBar from "../../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { station } from "../_shared/data";

const maru = M_PLUS_Rounded_1c({ weight: ["400", "500", "700", "800"], subsets: ["latin"], preload: false, display: "swap" });
const en = Fredoka({ weight: ["500", "600", "700"], subsets: ["latin"], display: "swap", variable: "--g-en" });

// G案（トップ＋下層3ページ：サービス・スタッフ・ステーション案内）に共通のヘッダーとフッター
export default function DesignGLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${maru.className} ${en.variable}`}>
      <DemoBar industry="nursing" current="g" />
      <div className={s.headerWrap}>
        <header className={s.header}>
          <Link href="/hp/nursing/g/" className={s.logo}>
            <span className={s.logoMark} aria-hidden="true">L</span>
            <span>
              lumina<b>.</b>
              <small>訪問看護ステーション</small>
            </span>
          </Link>
          <NavLinks />
        </header>
      </div>
      {children}
      <footer className={s.footer}>
        <div className={s.footerInner}>
          <div>
            <p className={s.footerLogo}>lumina<b>.</b></p>
            <p>{station.name}</p>
            <p>{station.address}</p>
            <p>TEL {station.tel}</p>
          </div>
          <nav className={s.footerNav} aria-label="フッターメニュー">
            <Link href="/hp/nursing/g/">トップ</Link>
            <Link href="/hp/nursing/g/services/">サービス</Link>
            <Link href="/hp/nursing/g/staff/">スタッフ</Link>
            <Link href="/hp/nursing/g/about/">ステーション案内</Link>
            <Link href="/hp/nursing/recruit/">採用情報</Link>
          </nav>
        </div>
        <p className={s.footerNote}>※デモ用の架空の事業所です。人物はすべて架空のイラストです。</p>
      </footer>
    </div>
  );
}
