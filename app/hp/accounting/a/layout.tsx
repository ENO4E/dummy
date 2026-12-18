import type { Metadata } from "next";
import Link from "next/link";
import styles from "./hp.module.css";
import { office } from "../_shared/data";
import DemoBar from "../../_shared/DemoBar";

export const metadata: Metadata = {
  title: { default: `A案 Clean Green | ${office.name}（デモ）`, template: `%s | A案 Clean Green | ${office.name}（デモ）` },
  description: "税務顧問・決算申告・会社設立・相続まで、中小企業と個人事業主を支える会計事務所です。（デモサイト）",
};

const nav = [
  { href: "/hp/accounting/a/", label: "トップ" },
  { href: "/hp/accounting/a/services/", label: "サービス" },
  { href: "/hp/accounting/a/about/", label: "事務所案内" },
  { href: "/hp/accounting/a/contact/", label: "お問い合わせ" },
];

export default function HpLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.site}>
      <DemoBar industry="accounting" current="a" />
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/hp/accounting/a/" className={styles.logo}>
            <span className={styles.logoMark}>S</span>
            {office.name}
          </Link>
          <nav className={styles.nav}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <div>
            <p className={styles.footerName}>{office.name}</p>
            <p>{office.address}</p>
            <p>
              TEL {office.tel}　{office.hours}
            </p>
          </div>
          <nav className={styles.footerNav} aria-label="フッターのナビ">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <p className={styles.demoNote}>※デモ用の架空の会社です。掲載の名称・住所・電話番号・人物・料金はすべて架空のものです。</p>
          <p className={styles.copy}>© {office.nameEn}（デモ）</p>
        </div>
      </footer>
    </div>
  );
}
