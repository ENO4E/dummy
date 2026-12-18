import Link from "next/link";
import s from "./c.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { station } from "../_shared/data";

// C案（トップ・できること・ステーション・ストーリー）に共通のヘッダーとフッター。
// ヘッダーは各ページの全画面写真の上に重ねる
export default function DesignCLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <DemoBar current="c" />
      <div className={s.stage}>
        <header className={s.header}>
          <Link href="/hp/nursing/c/" className={s.logo}>LUMINA<small>訪問看護ステーション</small></Link>
          <NavLinks />
        </header>
        {children}
      </div>
      <footer className={s.footer}>
        <p className={s.footerLogo}>LUMINA</p>
        <nav className={s.footerNav}>
          <Link href="/hp/nursing/c/">トップ</Link>
          <Link href="/hp/nursing/c/services/">できること</Link>
          <Link href="/hp/nursing/c/about/">ステーション</Link>
          <Link href="/hp/nursing/c/stories/">ストーリー</Link>
          <Link href="/hp/nursing/recruit/">採用情報</Link>
        </nav>
        <p>ルミナ訪問看護ステーション　{station.address}</p>
        <p>TEL {station.tel}　{station.hours}</p>
        <p className={s.footerNote}>※デモ用の架空の事業所です</p>
      </footer>
    </div>
  );
}
