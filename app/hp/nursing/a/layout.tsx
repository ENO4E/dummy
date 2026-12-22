import Link from "next/link";
import { Shippori_Mincho } from "next/font/google";
import s from "./a.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { station } from "../_shared/data";

const mincho = Shippori_Mincho({ weight: ["500", "700"], subsets: ["latin"], preload: false, display: "swap" });

// A案（トップ・できること・ステーション案内）に共通のヘッダーとフッター
export default function DesignALayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${mincho.className}`}>
      <DemoBar current="a" />
      <header className={s.header}>
        <Link href="/hp/nursing/a/" className={s.logo}>
          タックス<small>訪問看護ステーション</small>
        </Link>
        <NavLinks />
      </header>
      {children}
      <footer className={s.footer}>
        <nav className={s.footerNav}>
          <Link href="/hp/nursing/a/">トップ</Link>
          <Link href="/hp/nursing/a/services/">できること</Link>
          <Link href="/hp/nursing/a/about/">ステーション案内</Link>
          <Link href="/hp/nursing/a/about/#access">アクセス</Link>
          <Link href="/hp/nursing/recruit/">採用情報</Link>
        </nav>
        <p className={s.footerLogo}>タックス訪問看護ステーション</p>
        <p>{station.address}　TEL {station.tel}</p>
        <p>{station.hours}</p>
        <p className={s.footerNote}>※デモ用の架空の事業所です</p>
      </footer>
    </div>
  );
}
