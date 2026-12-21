import Link from "next/link";
import { Josefin_Sans, Zen_Kaku_Gothic_Antique } from "next/font/google";
import s from "./f.module.css";
import DemoBar from "../../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { Leaf } from "./parts";
import { station } from "../_shared/data";

const jp = Zen_Kaku_Gothic_Antique({ weight: ["400", "500", "700"], subsets: ["latin"], preload: false, display: "swap" });
const en = Josefin_Sans({ weight: ["300", "400", "600"], subsets: ["latin"], display: "swap", variable: "--f-en" });

// F案（トップ＋下層2ページ：サービス・ステーション案内）に共通のヘッダーとフッター
export default function DesignFLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${jp.className} ${en.variable}`}>
      <DemoBar industry="nursing" current="f" />
      <header className={s.header}>
        <Link href="/hp/nursing/f/" className={s.logo}>
          <Leaf className={s.logoLeaf} />
          <span>
            <small>LUMINA HOME NURSING</small>
            ルミナ訪問看護
          </span>
        </Link>
        <NavLinks />
      </header>
      {children}
      <footer className={s.footer}>
        <div className={s.footerInner}>
          <div>
            <p className={s.footerLogo}>
              <Leaf className={s.logoLeaf} />
              {station.name}
            </p>
            <p>{station.address}</p>
            <p>TEL {station.tel}　{station.hours}</p>
          </div>
          <nav className={s.footerNav} aria-label="フッターメニュー">
            <Link href="/hp/nursing/f/">トップ</Link>
            <Link href="/hp/nursing/f/services/">サービス</Link>
            <Link href="/hp/nursing/f/about/">ステーション案内</Link>
            <Link href="/hp/nursing/recruit/">採用情報</Link>
          </nav>
        </div>
        <p className={s.footerNote}>※デモ用の架空の事業所です。人物はすべて架空のイラストです。</p>
      </footer>
    </div>
  );
}
