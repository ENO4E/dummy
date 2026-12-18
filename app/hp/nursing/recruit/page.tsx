import type { Metadata } from "next";
import Link from "next/link";
import { Klee_One, Zen_Maru_Gothic } from "next/font/google";
import styles from "./recruit.module.css";
import DummyPhoto from "../_shared/DummyPhoto";
import DemoBar from "../_shared/DemoBar";
import EntryForm from "./EntryForm";
import {
  day,
  faqs,
  interviews,
  jobs,
  jobTable,
  recruitNews,
  recruitPointsV2,
  recruitStats,
  recruitUnits,
  selection,
  station,
} from "../_shared/data";

// 採用ページ。構成は採用サイトによくある形(手書き風コピー・ひし形の写真・職種×雇用形態の一覧など)を参考にした、オリジナルのデモ
const hand = Klee_One({ weight: ["600"], subsets: ["latin"], preload: false, display: "swap" });
const maru = Zen_Maru_Gothic({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });

export const metadata: Metadata = {
  title: `採用情報 | ${station.name}`,
  description: "訪問看護ステーションの採用ページ（営業デモ用の架空の事業所）。",
};

const menu = [
  { href: "#about", label: "私たちについて" },
  { href: "#points", label: "3つのポイント" },
  { href: "#works", label: "1日の流れ" },
  { href: "#interview", label: "スタッフの声" },
  { href: "#jobs", label: "募集職種" },
  { href: "#faq", label: "よくある質問" },
];

const mosaic = [
  { label: "笑顔のスタッフ集合", tone: "peach" as const },
  { label: "先輩との同行訪問", tone: "rose" as const },
  { label: "電動自転車で訪問へ", tone: "lemon" as const },
  { label: "休憩スペースで談笑", tone: "apricot" as const },
  { label: "ご家族と笑い合う", tone: "sand" as const },
];

export default function Recruit() {
  return (
    <div className={`${styles.site} ${maru.className}`}>
      <DemoBar />
      <header className={styles.header}>
        <Link href="/hp/nursing/recruit/" className={styles.logo}>
          <span className={styles.logoEn}>LUMINA</span>
          <span className={styles.logoJa}>採用サイト</span>
        </Link>
        <nav className={styles.nav} aria-label="採用ページのメニュー">
          {menu.map((m) => (
            <a key={m.href} href={m.href}>
              {m.label}
            </a>
          ))}
        </nav>
        <div className={styles.headerCta}>
          <a href="#jobs" className={styles.pillJobs}>
            <small>Jobs</small>募集職種
          </a>
          <a href="#entry" className={styles.pillEntry}>
            <small>Entry</small>エントリー
          </a>
        </div>
      </header>

      <main>
        {/* ヒーロー:手書き風のコピー + ひし形の写真 */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.heroEyebrow}>訪問看護ステーション ルミナ ｜ 採用情報</p>
              <h1 className={`${styles.heroTitle} ${hand.className}`}>
                <span>家で、</span>
                <span>ひとりに、</span>
                <span>とことん。</span>
              </h1>
              <p className={styles.heroLead}>
                病院の外にも、看護の仕事があります。
                <br />
                一人ひとりの暮らしに、じっくり向き合う仲間を探しています。
              </p>
            </div>
            <div className={styles.diamonds} aria-label="職場の様子">
              {mosaic.map((m, i) => (
                <div key={m.label} className={`${styles.diamond} ${styles[`d${i + 1}`]}`}>
                  <DummyPhoto label={m.label} tone={m.tone} className={styles.diamondPhoto} />
                </div>
              ))}
            </div>
          </div>
          <div className={styles.marquee} aria-hidden="true">
            <div className={styles.marqueeTrack}>
              {Array.from({ length: 2 }).map((_, i) => (
                <span key={i}>HOME NURSING ・ JOIN OUR TEAM ・ LUMINA RECRUIT ・&nbsp;</span>
              ))}
            </div>
          </div>
        </section>

        {/* メッセージ */}
        <section className={styles.message}>
          <p className={`${styles.messageHead} ${hand.className}`}>「おかえり」と言える看護を。</p>
          <p>
            訪問看護の仕事は、利用者さんの「家」におじゃまするところから始まります。
            <br />
            病気だけでなく、その人の好きなもの、家族との時間、台所の匂いまで。
            <br />
            暮らしごと支える看護を、チームで一緒につくっていきませんか。
          </p>
        </section>

        {/* お知らせ */}
        <section className={styles.news}>
          <h2 className={styles.secTitle}>
            <span className={styles.secEn}>News</span>採用のお知らせ
          </h2>
          <ul className={styles.newsList}>
            {recruitNews.map((n) => (
              <li key={n.title}>
                <time>{n.date}</time>
                <span className={styles.newsTag}>{n.tag}</span>
                <span>{n.title}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 私たちについて:3つの事業の円 */}
        <section id="about" className={styles.about}>
          <div className={styles.aboutText}>
            <h2 className={styles.secTitle}>
              <span className={styles.secEn}>About</span>私たちについて
            </h2>
            <p>
              ルミナは、看護師・リハビリ職・ケアマネジャーが同じ事務所で働く訪問看護ステーションです。職種の垣根なく相談しあい、利用者さんの「家で過ごしたい」を支えています。
            </p>
            <dl className={styles.stats}>
              {recruitStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.note}>※数値はデモ用の例示です</p>
          </div>
          <div className={styles.circles}>
            {recruitUnits.map((u, i) => (
              <div key={u.name} className={`${styles.circle} ${styles[`c${i + 1}`]}`}>
                <strong>{u.name}</strong>
                <span>{u.sub}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3つのポイント */}
        <section id="points" className={styles.points}>
          <h2 className={styles.secTitle}>
            <span className={styles.secEn}>Point</span>ルミナで働く、3つのポイント
          </h2>
          <div className={styles.pointGrid}>
            {recruitPointsV2.map((p) => (
              <article key={p.no} className={styles.point}>
                <span className={styles.pointNo} aria-hidden="true">
                  #{p.no}
                </span>
                <DummyPhoto label={p.img} tone="peach" className={styles.pointPhoto} />
                <h3 className={hand.className}>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 1日の流れ */}
        <section id="works" className={styles.works}>
          <div className={styles.worksInner}>
            <div>
              <h2 className={styles.secTitle}>
                <span className={styles.secEn}>Works</span>看護師の1日
              </h2>
              <ol className={styles.timeline}>
                {day.map((d) => (
                  <li key={d.time}>
                    <time>{d.time}</time>
                    <div>
                      <strong>{d.title}</strong>
                      <p>{d.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.strips}>
              <DummyPhoto label="朝のミーティング" tone="apricot" className={styles.strip} />
              <DummyPhoto label="タブレットで記録" tone="sand" className={styles.strip} />
              <DummyPhoto label="夕暮れに歩いて退勤" tone="rose" className={styles.strip} />
            </div>
          </div>
        </section>

        {/* スタッフの声 */}
        <section id="interview" className={styles.interview}>
          <h2 className={styles.secTitle}>
            <span className={styles.secEn}>Interview</span>スタッフの声
          </h2>
          <div className={styles.cards}>
            {interviews.map((v) => (
              <article key={v.name} className={styles.card}>
                <span className={styles.tape} aria-hidden="true" />
                <DummyPhoto label={v.name} tone={v.tone} className={styles.cardPhoto} />
                <p className={`${styles.cardCatch} ${hand.className}`}>{v.catch}</p>
                <p className={styles.cardName}>{v.name}</p>
                <p className={styles.cardMeta}>{v.meta}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>※スタッフは架空の人物です</p>
        </section>

        {/* 募集職種 */}
        <section id="jobs" className={styles.jobs}>
          <h2 className={styles.secTitle}>
            <span className={styles.secEn}>Jobs</span>募集職種
          </h2>
          <div className={styles.jobGrid}>
            {jobTable.map((j) => (
              <div key={j.role} className={styles.job}>
                <DummyPhoto label={j.img} tone="apricot" className={styles.jobPhoto} />
                <h3>{j.role}</h3>
                <ul>
                  {j.types.map((t) =>
                    t.open ? (
                      <li key={t.t}>
                        <a href="#entry">
                          {t.t}
                          <span aria-hidden="true">→</span>
                        </a>
                      </li>
                    ) : (
                      <li key={t.t} className={styles.closed}>
                        <span>
                          {t.t}
                          <small>募集なし</small>
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>

          <h3 className={styles.subTitle}>募集要項（主な職種）</h3>
          <div className={styles.reqTable}>
            {jobs.map((j) => (
              <dl key={j.role + j.type}>
                <dt>
                  {j.role}
                  <span>{j.type}</span>
                </dt>
                <dd>
                  <strong>{j.salary}</strong>
                  <p>{j.detail}</p>
                  <p className={styles.tags}>
                    {j.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                </dd>
              </dl>
            ))}
          </div>
          <p className={styles.note}>※給与・条件はデモ用の例示です</p>
        </section>

        {/* 見学のバナー */}
        <section className={styles.banner}>
          <div>
            <p className={`${styles.bannerHead} ${hand.className}`}>まずは、見学から。</p>
            <p>応募の前に、30分ほどの見学やカジュアル面談ができます。同行訪問の様子もお話しします。</p>
          </div>
          <ol className={styles.steps}>
            {selection.map((s, i) => (
              <li key={s}>
                <span>STEP{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </section>

        {/* よくある質問 */}
        <section id="faq" className={styles.faq}>
          <h2 className={styles.secTitle}>
            <span className={styles.secEn}>FAQ</span>よくある質問
          </h2>
          <div className={styles.faqList}>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  <span className={styles.q}>Q</span>
                  {f.q}
                </summary>
                <p>
                  <span className={styles.a}>A</span>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* お問い合わせ + エントリー */}
        <section id="entry" className={styles.entry}>
          <h2 className={styles.secTitle}>
            <span className={styles.secEn}>Entry</span>見学・エントリー
          </h2>
          <div className={styles.contactPills}>
            <a href={`tel:${station.tel.replace(/-/g, "")}`} className={styles.pillTel}>
              <small>お電話でのお問い合わせ（採用担当）</small>
              {station.tel}
            </a>
            <a href="#entry-form" className={styles.pillForm}>
              <small>24時間受付</small>エントリーフォーム
            </a>
          </div>
          <div id="entry-form" className={styles.formWrap}>
            <EntryForm />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <p className={styles.footerName}>{station.name}</p>
            <p>{station.address}</p>
            <p>TEL {station.tel}</p>
          </div>
          <ul className={styles.sitemap}>
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href}>{m.label}</a>
              </li>
            ))}
            <li>
              <a href="#entry">エントリー</a>
            </li>
            <li>
              <Link href="/hp/nursing/d/">ステーションのホームページ</Link>
            </li>
          </ul>
        </div>
        <p className={styles.copy}>© {station.nameEn}（デモ）</p>
      </footer>
    </div>
  );
}
