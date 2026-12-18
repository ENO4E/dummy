import type { Metadata } from "next";
import styles from "../hp.module.css";
import { flow, office } from "../../_shared/data";
import ContactForm from "./ContactForm";
import Reveal from "../../../_shared/Reveal";
import { H2, PageHead } from "../parts";

export const metadata: Metadata = { title: "お問い合わせ" };

const ways = [
  { icon: "☎", title: "お電話", main: office.tel, sub: office.hours },
  { icon: "✉", title: "フォーム", main: "24時間受付", sub: "2営業日以内にご返信します" },
  { icon: "◎", title: "オンライン面談", main: "全国から対応", sub: "初回のご相談は無料です" },
];

// 架空のよくある質問
const faqs = [
  { q: "初回の相談に費用はかかりますか？", a: "初回のご相談は無料です。お見積りをご提示し、ご納得いただいてからのご契約になります。" },
  { q: "今の顧問税理士からの切り替えは難しいですか？", a: "決算の区切りに合わせて切り替える方が多く、引き継ぎの手順もご案内します。" },
  { q: "相談の時に何を用意すればよいですか？", a: "直近の決算書か確定申告書があれば十分です。設立前の方は事業の概要をお聞かせください。" },
  { q: "遠方でも依頼できますか？", a: "面談・資料のやり取りはオンラインで完結できます。" },
];

export default function Contact() {
  return (
    <>
      <PageHead
        title="お問い合わせ"
        en="Contact"
        lead={`お電話（${office.tel}）またはフォームからご連絡ください。2営業日以内にご返信します。`}
      />

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.grid3}>
            {ways.map((w, i) => (
              <Reveal key={w.title} variant="up" delay={i * 140}>
                <div className={`${styles.way} ${styles.lift}`}>
                  <span className={styles.wayIcon} aria-hidden="true">{w.icon}</span>
                  <h3>{w.title}</h3>
                  <p className={styles.wayMain}>{w.main}</p>
                  <p>{w.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <H2>お問い合わせフォーム</H2>
          <Reveal variant="up">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <H2>お問い合わせ後の流れ</H2>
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

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <H2>よくあるご質問</H2>
          <div className={styles.faq}>
            {faqs.map((f, i) => (
              <Reveal key={f.q} variant="fade" delay={i * 100}>
                <details className={styles.faqItem}>
                  <summary>
                    <span className={styles.faqQ} aria-hidden="true">Q</span>
                    {f.q}
                  </summary>
                  <p>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
