import Link from "next/link";
import styles from "./hp.module.css";
import Reveal from "../../_shared/Reveal";
import { office } from "../_shared/data";

// A案の下層ページ共通の見出し（形が変わる blob ＋ パンくず）
export function PageHead({ title, en, lead }: { title: string; en: string; lead: string }) {
  return (
    <section className={styles.pageHead}>
      <span className={styles.headBlob} aria-hidden="true" />
      <span className={styles.headBlob2} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={`${styles.crumb} ${styles.fadeUp}`}>
          <Link href="/hp/accounting/a/">トップ</Link>
          <span aria-hidden="true">›</span>
          {title}
        </p>
        <p className={`${styles.headEn} ${styles.fadeUp}`}>{en}</p>
        <h1 className={`${styles.fadeUp} ${styles.d1}`}>{title}</h1>
        <p className={`${styles.fadeUp} ${styles.d2}`}>{lead}</p>
      </div>
    </section>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <Reveal variant="left">
      <h2 className={styles.h2}>{children}</h2>
    </Reveal>
  );
}

// 下層ページ末尾の相談の帯
export function CtaBand() {
  return (
    <section className={styles.cta}>
      <span className={styles.ctaBlob} aria-hidden="true" />
      <Reveal variant="up" className={styles.inner}>
        <h2>初回のご相談は無料です</h2>
        <p>
          お電話（{office.tel}）またはフォームから。{office.hours}
        </p>
        <Link href="/hp/accounting/a/contact/" className={styles.btnLight}>
          お問い合わせ
        </Link>
      </Reveal>
    </section>
  );
}
