import type { Metadata } from "next";
import Link from "next/link";
import styles from "../hp.module.css";
import { flow, prices, services } from "../../_shared/data";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import { CtaBand, H2, PageHead } from "../parts";

export const metadata: Metadata = { title: "サービス" };

// 架空の「こんな方に」
const targets = [
  { title: "これから起業する方", text: "法人化の判断から設立後の記帳まで、最初の一年を一緒に進めます。", link: "会社設立・創業支援" },
  { title: "経理を任せたい会社", text: "クラウド会計と給与計算の代行で、社内の作業時間を減らします。", link: "経理のクラウド化" },
  { title: "代替わりを考える経営者", text: "自社株の評価と承継の計画を、早めに整理しておきましょう。", link: "相続・事業承継" },
];

export default function Services() {
  return (
    <>
      <PageHead title="サービス" en="Services" lead="事業のステージに合わせて、必要なサポートをお選びいただけます。" />

      <section className={styles.section}>
        <div className={styles.inner}>
          <H2>業務の一覧</H2>
          <div className={styles.grid2}>
            {services.map((s, i) => (
              <Reveal key={s.title} variant="up" delay={(i % 2) * 140} className={styles.cell}>
                <div className={`${styles.card} ${styles.lift}`}>
                  <span className={styles.cardIcon} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p className={styles.cardLead}>{s.summary}</p>
                  <p>{s.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <H2>こんな方におすすめです</H2>
          <div className={styles.split}>
            <Reveal variant="clip" className={styles.splitArt}>
              <Illust src="accounting/desk" alt="書類を整理する経理担当者" className={styles.splitIllust} />
            </Reveal>
            <ul className={styles.targets}>
              {targets.map((t, i) => (
                <li key={t.title}>
                  <Reveal variant="right" delay={i * 150} className={styles.target}>
                    <span className={styles.check} aria-hidden="true">✓</span>
                    <div>
                      <h3>{t.title}</h3>
                      <p>{t.text}</p>
                      <span className={styles.tag}>{t.link}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <H2>料金の目安</H2>
          <Reveal variant="up" className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>プラン</th>
                  <th>料金</th>
                  <th>備考</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((p) => (
                  <tr key={p.plan}>
                    <td>{p.plan}</td>
                    <td>{p.price}</td>
                    <td>{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className={styles.note}>※ デモ用の例示です。売上規模・仕訳数により変動します。表示はすべて税抜です。</p>
          <p className={styles.more}>
            <Link href="/hp/accounting/a/contact/">お見積りを依頼する →</Link>
          </p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <H2>ご契約までの流れ</H2>
          <ol className={styles.flow}>
            {flow.map((f, i) => (
              <li key={f.step}>
                <Reveal variant="up" delay={i * 150} className={styles.flowItem}>
                  <span className={styles.flowStep}>{f.step}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
