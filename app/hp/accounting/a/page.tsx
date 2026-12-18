import Link from "next/link";
import styles from "./hp.module.css";
import { news, services, stats, strengths } from "../_shared/data";
import Illust from "../../_shared/Illust";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";

export default function HpTop() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`${styles.inner} ${styles.heroInner}`}>
          <div className={styles.heroBody}>
            <p className={styles.heroSub}>中小企業・個人事業主の会計パートナー</p>
            <h1 className={styles.heroTitle}>
              数字の不安をなくして、
              <br />
              本業に集中できる毎日を。
            </h1>
            <p className={styles.heroText}>
              税務顧問から決算申告、会社設立、相続まで。経営の身近な相談相手として、事業の成長を支えます。
            </p>
            <div className={styles.heroActions}>
              <Link href="/hp/accounting/a/contact/" className={styles.btnPrimary}>
                無料相談を予約する
              </Link>
              <Link href="/hp/accounting/a/services/" className={styles.btnGhost}>
                サービスを見る
              </Link>
            </div>
          </div>
          <div className={styles.heroArt}>
            <span className={styles.blob} aria-hidden="true" />
            <span className={styles.blob2} aria-hidden="true" />
            <Illust src="accounting/consult" alt="税理士と経営者が打ち合わせをしている様子" className={styles.heroIllust} />
            <span className={`${styles.chip} ${styles.chip1}`} aria-hidden="true">✓ 決算・申告</span>
            <span className={`${styles.chip} ${styles.chip2}`} aria-hidden="true">✓ 月次の相談</span>
          </div>
        </div>
      </section>

      <section className={styles.stats}>
        <div className={`${styles.inner} ${styles.statsGrid}`}>
          {stats.map((st, i) => (
            <Reveal key={st.label} variant="up" delay={i * 120}>
              <div className={styles.stat}>
                <p className={styles.statValue}>
                  <CountUp to={st.value} />
                  <small>{st.unit}</small>
                </p>
                <p className={styles.statLabel}>{st.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <Reveal variant="left">
            <h2 className={styles.h2}>サービス</h2>
          </Reveal>
          <div className={styles.grid3}>
            {services.map((s, i) => (
              <Reveal key={s.title} variant="up" delay={(i % 3) * 120} className={styles.cell}>
                <div className={`${styles.card} ${styles.lift}`}>
                  <span className={styles.cardIcon} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className={styles.more}>
            <Link href="/hp/accounting/a/services/">サービスの詳細 →</Link>
          </p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <Reveal variant="left">
            <h2 className={styles.h2}>選ばれる理由</h2>
          </Reveal>
          <div className={styles.grid3}>
            {strengths.map((s, i) => (
              <Reveal key={s.title} variant="zoom" delay={i * 180}>
                <div className={`${styles.strength} ${styles.lift}`}>
                  <span className={styles.num}>0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <Reveal variant="left">
            <h2 className={styles.h2}>お知らせ</h2>
          </Reveal>
          <ul className={styles.news}>
            {news.map((n, i) => (
              <li key={n.title}>
                <Reveal variant="fade" delay={i * 100} className={styles.newsRow}>
                  <time>{n.date}</time>
                  <span className={styles.tag}>{n.label}</span>
                  <span>{n.title}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.cta}>
        <span className={styles.ctaBlob} aria-hidden="true" />
        <Reveal variant="up" className={styles.inner}>
          <h2>初回のご相談は無料です</h2>
          <p>顧問契約の切り替えや、設立前のご相談もお気軽にどうぞ。</p>
          <Link href="/hp/accounting/a/contact/" className={styles.btnLight}>
            お問い合わせ
          </Link>
        </Reveal>
      </section>
    </>
  );
}
