import Link from "next/link";
import { Zen_Maru_Gothic } from "next/font/google";
import s from "./d.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { station } from "../_shared/data";

const maru = Zen_Maru_Gothic({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

// D案（トップ＋下層4ページ：できること・ステーション案内・なかまたち・ご利用の流れ）に共通のヘッダーとフッター
export default function DesignDLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${maru.className}`}>
      <DemoBar current="d" />
      <header className={s.header}>
        <Link href="/hp/nursing/d/" className={s.logo}>
          <span className={s.logoSun} aria-hidden="true" />
          <span>
            <small>訪問看護ステーション</small>
            たっくす
          </span>
        </Link>
        <NavLinks />
      </header>
      {children}
      <footer className={s.footer}>
        <nav className={s.footerNav}>
          <Link href="/hp/nursing/d/">トップ</Link>
          <Link href="/hp/nursing/d/services/">できること</Link>
          <Link href="/hp/nursing/d/about/">ステーション案内</Link>
          <Link href="/hp/nursing/d/staff/">なかまたち</Link>
          <Link href="/hp/nursing/d/flow/">ご利用の流れ・Q&amp;A</Link>
          <Link href="/hp/nursing/recruit/">採用情報</Link>
        </nav>
        <p><strong>{station.name}</strong></p>
        <p>{station.address}　TEL {station.tel}</p>
        <p className={s.footerNote}>※デモ用の架空の事業所です</p>
      </footer>
    </div>
  );
}
