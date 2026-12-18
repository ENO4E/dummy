import Link from "next/link";
import s from "./b.module.css";
import DemoBar from "../_shared/DemoBar";
import NavLinks from "./NavLinks";
import { station } from "../_shared/data";

// B案（トップ・サービス・ステーション・スタッフ）に共通のヘッダーとフッター
export default function DesignBLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <DemoBar current="b" />
      <header className={s.header}>
        <Link href="/hp/nursing/b/" className={s.logo}>
          <span className={s.logoDot} />
          Lumina<span className={s.logoJp}>訪問看護ステーション</span>
        </Link>
        <NavLinks />
      </header>
      {children}
      <footer className={s.footer}>
        <div className={s.footerGrid}>
          <div>
            <p><strong>ルミナ訪問看護ステーション</strong></p>
            <p>{station.address}</p>
            <p>TEL {station.tel}・{station.hours}</p>
          </div>
          <nav className={s.footerNav}>
            <Link href="/hp/nursing/b/">トップ</Link>
            <Link href="/hp/nursing/b/services/">サービス</Link>
            <Link href="/hp/nursing/b/about/">ステーション</Link>
            <Link href="/hp/nursing/b/staff/">スタッフ</Link>
            <Link href="/hp/nursing/recruit/">採用情報</Link>
          </nav>
        </div>
        <p className={s.footerNote}>※デモ用の架空の事業所です</p>
      </footer>
    </div>
  );
}
