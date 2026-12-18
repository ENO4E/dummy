import Link from "next/link";
import { Inter } from "next/font/google";
import s from "./e.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import Cursor from "./Cursor";
import { station } from "../_shared/data";

const inter = Inter({ subsets: ["latin"], weight: ["400", "700", "900"], display: "swap" });

// E案（トップ＋下層6ページ）に共通のヘッダーとフッター。ページ遷移の幕は template.tsx、追いかけるカーソルは Cursor.tsx
export default function DesignELayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${inter.className}`}>
      <DemoBar current="e" />
      <span className={s.progress} aria-hidden="true" />
      <Cursor />
      <header className={s.header}>
        <Link href="/hp/nursing/e/" className={s.logo}>LUMINA®</Link>
        <span className={s.meta}>訪問看護ステーション</span>
        <NavLinks />
      </header>
      {children}
      <footer className={s.footer}>
        <div className={s.footerTop}>
          <div>
            <p className={s.mono}>Contact</p>
            <a href={`tel:${station.tel}`} className={s.footerTel}>{station.tel}</a>
            <p className={s.footerSub}>{station.hours}</p>
          </div>
          <nav className={s.footerNav}>
            <p className={s.mono}>Index</p>
            <Link href="/hp/nursing/e/">00 トップ</Link>
            <Link href="/hp/nursing/e/services/">01 サービス</Link>
            <Link href="/hp/nursing/e/about/">02 ステーション</Link>
            <Link href="/hp/nursing/e/staff/">03 スタッフ</Link>
            <Link href="/hp/nursing/e/flow/">04 ご利用の流れ・FAQ</Link>
            <Link href="/hp/nursing/e/news/">05 お知らせ</Link>
            <Link href="/hp/nursing/e/contact/">06 お問い合わせ</Link>
            <Link href="/hp/nursing/recruit/">07 採用情報 ↗</Link>
          </nav>
          <div>
            <p className={s.mono}>Address</p>
            <p className={s.footerSub}>{station.address}</p>
            <p className={s.footerSub}>訪問エリア：{station.area}</p>
          </div>
        </div>
        <p className={s.footerGiant} aria-hidden="true">LUMINA<span>®</span></p>
        <div className={s.footerBottom}>
          <span>© LUMINA Home Nursing</span>
          <span>※デモ用の架空の事業所です</span>
        </div>
      </footer>
    </div>
  );
}
