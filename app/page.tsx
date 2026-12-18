import Link from "next/link";
import styles from "./page.module.css";

const demos = [
  {
    href: "/hp/",
    label: "Website",
    title: "ホームページ",
    text: "会計事務所の公開サイト。サービス紹介・料金・事務所案内・お問い合わせフォーム。",
    tags: ["4ページ", "スマホ対応"],
    accent: "teal",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
      </svg>
    ),
  },
  {
    href: "/hp/nursing/f/",
    label: "Website",
    title: "訪問看護のホームページ（F案・採用ページ）",
    text: "訪問看護ステーションの公開サイト。事業内容・スタッフの雰囲気・ご利用の流れと採用情報。",
    tags: ["2ページ", "採用ページ", "写真はダミー"],
    accent: "teal",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
        <path d="M12 17s-3-1.8-3-3.7a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8C15 15.2 12 17 12 17z" />
      </svg>
    ),
  },
  {
    href: "/hp/nursing/",
    label: "Design",
    title: "訪問看護HP デザイン案",
    text: "同じ内容で見た目だけを変えた6案（Editorial・Bento・Cinematic・Organic・Swiss・Warm Soft）。暖色系。",
    tags: ["6案", "比較用"],
    accent: "blue",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
  {
    href: "/intranet/",
    label: "Intranet",
    title: "イントラネット",
    text: "所内向けポータル。お知らせ・顧問先一覧・申告スケジュール・書類をひとまとめに。",
    tags: ["5ページ", "検索・絞り込み"],
    accent: "blue",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 9v11" />
      </svg>
    ),
  },
] as const;

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.wrap}>
        <header className={styles.head}>
          <span className={styles.pill}>
            <span className={styles.dot} />
            Demo
          </span>
          <h1 className={styles.title}>デモを選んでください</h1>
          <p className={styles.lead}>営業デモ用のサンプルです。表示されている事務所・顧問先などはすべて架空です。</p>
        </header>

        <div className={styles.grid}>
          {demos.map((d) => (
            <Link key={d.href} href={d.href} className={`${styles.card} ${styles[d.accent]}`}>
              <div className={styles.icon}>{d.icon}</div>
              <span className={styles.label}>{d.label}</span>
              <h2 className={styles.cardTitle}>{d.title}</h2>
              <p className={styles.cardText}>{d.text}</p>
              <div className={styles.foot}>
                <div className={styles.tags}>
                  {d.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className={styles.domain}>dummy.tax-plan.net</p>
      </div>
    </main>
  );
}
