import type { Metadata } from "next";
import Link from "next/link";
import s from "./hp.module.css";
import { industries, tiers, tierOf } from "./_shared/catalog";

export const metadata: Metadata = { title: "ホームページのデモ一覧" };

// 業種ごとのアイコン
const icons = {
  accounting: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h8" />
    </svg>
  ),
  nursing: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M12 17s-3-1.8-3-3.7a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8C15 15.2 12 17 12 17z" />
    </svg>
  ),
  construction: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 20h18M5 20V9h6v11M11 13h8v7M7 12h2M7 15h2M14 16h2" />
      <path d="M5 9 8 5l3 4M13 3v6M13 3h7l-2 3" />
    </svg>
  ),
} as const;

export default function HpIndex() {
  return (
    <main className={s.page}>
      <div className={s.glow} aria-hidden="true" />
      <div className={s.wrap}>
        <Link href="/" className={s.back}>
          ← デモの選択に戻る
        </Link>
        <header className={s.head}>
          <h1 className={s.title}>ホームページのデモ</h1>
          <p className={s.lead}>業種を選び、デザイン案をクリックしてください。表示される事業者・人物・連絡先はすべて架空です。</p>
        </header>

        <ul className={s.tiers} aria-label="価格帯">
          {Object.entries(tiers).map(([id, t]) => (
            <li key={id}>
              <span className={s.tierId}>{id.toUpperCase()}</span>
              <strong>{t.name}</strong>
              <span className={s.tierPrice}>{t.price}</span>
              <small>{t.note}</small>
            </li>
          ))}
        </ul>
        <p className={s.tierNote}>※金額は税別の目安です。ページ数・原稿・写真撮影の有無で変わります。訪問看護の F〜J 案は、F=A・G=B・H=C・I=D・J=E と同じ価格帯です。</p>

        <div className={s.grid}>
          {industries.map((ind, i) => (
            <section key={ind.id} className={s.card} style={{ animationDelay: `${i * 120}ms` }}>
              <div className={s.cardHead}>
                <div className={s.icon}>{icons[ind.id]}</div>
                <div>
                  <span className={s.label}>{ind.en}</span>
                  <h2 className={s.cardTitle}>{ind.label}のウェブサイト</h2>
                </div>
              </div>
              <p className={s.cardText}>{ind.text}</p>
              <ul className={s.designs}>
                {ind.designs.map((d) => (
                  <li key={d.id}>
                    <Link href={`/hp/${ind.id}/${d.id}/`} className={s.design} style={{ ["--dc" as string]: d.color }}>
                      <span className={s.badge}>{d.id.toUpperCase()}</span>
                      <span className={s.dText}>
                        <strong>{d.name}</strong>
                        <small>{d.text}</small>
                      </span>
                      <span className={s.price}>
                        <small>{tierOf(d).name}</small>
                        {tierOf(d).price}
                      </span>
                      <span className={s.go} aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {ind.extra && (
                <Link href={ind.extra.href} className={s.extra}>
                  {ind.extra.label} →
                </Link>
              )}
            </section>
          ))}
        </div>

        <p className={s.domain}>dummy.tax-plan.net</p>
      </div>
    </main>
  );
}
