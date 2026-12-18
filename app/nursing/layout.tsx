import type { Metadata } from "next";
import Link from "next/link";
import styles from "./nursing.module.css";
import { station } from "./data";

export const metadata: Metadata = {
  title: { default: station.name, template: `%s | ${station.name}` },
  description: "看護師・リハビリ職がご自宅に伺い、住み慣れた家での暮らしを支える訪問看護ステーションです。（デモサイト）",
};

const nav = [
  { href: "/nursing/#about", label: "訪問看護とは" },
  { href: "/nursing/#services", label: "できること" },
  { href: "/nursing/#team", label: "スタッフ" },
  { href: "/nursing/#flow", label: "ご利用の流れ" },
];

export default function NursingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.site}>
      <div className={styles.demoBar}>このサイトは営業デモ用の架空の事業所サイトです（写真はすべてダミー）</div>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/nursing/" className={styles.logo}>
            <span className={styles.logoMark} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
                <path d="M12 17.2s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z" />
              </svg>
            </span>
            <span>
              <span className={styles.logoSub}>訪問看護ステーション</span>
              <span className={styles.logoName}>ルミナ</span>
            </span>
          </Link>
          <nav className={styles.nav} aria-label="メインメニュー">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href="/nursing/recruit/" className={styles.navRecruit}>
              採用情報
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <p className={styles.footerName}>{station.name}</p>
            <p>{station.address}</p>
            <p>TEL {station.tel}</p>
            <p>{station.hours}</p>
            <p>訪問エリア：{station.area}</p>
          </div>
          <ul className={styles.footerNav}>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/nursing/recruit/">採用情報</Link>
            </li>
          </ul>
        </div>
        <p className={styles.copy}>© {station.nameEn}（デモ）</p>
      </footer>
    </div>
  );
}
