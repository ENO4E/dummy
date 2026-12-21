import Link from "next/link";
import { Space_Grotesk, Zen_Kaku_Gothic_New } from "next/font/google";
import s from "./j.module.css";
import DemoBar from "../_shared/DemoBar";
import Header from "./Header";
import Glow from "./Glow";
import { station } from "../_shared/data";
import { pages } from "./nav";

const jp = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "500", "700", "900"], preload: false, display: "swap" });
const en = Space_Grotesk({ subsets: ["latin"], weight: ["300", "500", "700"], display: "swap", variable: "--j-en" });


// J案（トップ＋下層6ページ）に共通の外枠。
// 夜空とオーロラの背景・ポインタに追従する光・ガラスのヘッダー/フッター。ページ遷移の演出は template.tsx
export default function DesignJLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${s.site} ${jp.className} ${en.variable}`}>
      <DemoBar current="j" />
      <div className={s.sky} aria-hidden="true">
        <span className={s.stars} />
        <span className={`${s.stars} ${s.stars2}`} />
        <span className={`${s.aurora} ${s.aurora1}`} />
        <span className={`${s.aurora} ${s.aurora2}`} />
        <span className={`${s.aurora} ${s.aurora3}`} />
        <span className={s.horizon} />
      </div>
      <Glow />
      <span className={s.progress} aria-hidden="true" />
      <Header pages={pages} />
      <div className={s.main}>{children}</div>
      <footer className={s.footer}>
        <span className={s.footerLine} aria-hidden="true" />
        <div className={s.footerGrid}>
          <div>
            <Link href="/hp/nursing/j/" className={s.logo}>
              <i className={s.logoDot} aria-hidden="true" />LUMINA<small>Home Nursing</small>
            </Link>
            <p className={s.footerText}>{station.name}<br />{station.address}<br />訪問エリア：{station.area}</p>
          </div>
          <nav className={s.footerNav} aria-label="フッターナビ">
            <Link href="/hp/nursing/j/"><span className={s.en}>00</span>トップ</Link>
            {pages.map((p) => (
              <Link key={p.href} href={p.href}><span className={s.en}>{p.no}</span>{p.label}</Link>
            ))}
            <Link href="/hp/nursing/recruit/"><span className={s.en}>07</span>採用情報 ↗</Link>
          </nav>
          <div className={s.footerTelBox}>
            <p className={s.en}>24h / 365d hotline</p>
            <a href={`tel:${station.tel}`} className={s.footerTel}>{station.tel}</a>
            <p className={s.footerText}>{station.hours}</p>
          </div>
        </div>
        <p className={s.footerGiant} aria-hidden="true">LUMINA</p>
        <div className={s.footerBottom}>
          <span className={s.en}>© LUMINA Home Nursing — Aurora Glass</span>
          <span>※デモ用の架空の事業所です。人物はすべて架空のイラストです</span>
        </div>
      </footer>
    </div>
  );
}
