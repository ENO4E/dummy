import type { Metadata } from "next";
import styles from "../nursing.module.css";
import Photo from "../Photo";
import EntryForm from "./EntryForm";
import { day, jobs, recruitPoints, recruitStats, selection } from "../../_shared/data";

export const metadata: Metadata = { title: "採用情報" };

export default function Recruit() {
  return (
    <>
      <section className={styles.rHero}>
        <div className={styles.rHeroInner}>
          <div>
            <p className={styles.rEyebrow}>RECRUIT</p>
            <h1 className={styles.rTitle}>
              病院の外にも、
              <br />
              看護の仕事がある。
            </h1>
            <p className={styles.rLead}>
              一人ひとりの暮らしに、じっくり向き合う看護を。訪問看護が初めての方も、ブランクのある方も歓迎します。
            </p>
            <a href="#entry" className={styles.btnLight}>
              見学・エントリー
            </a>
          </div>
          <div className={styles.rHeroPhotos}>
            <Photo label="訪問前に準備をする看護師" tone="peach" />
            <Photo label="先輩との同行訪問" tone="rose" />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Numbers</p>
          <h2 className={styles.h2}>数字で見る働き方</h2>
          <div className={styles.stats}>
            {recruitStats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <p className={`${styles.note} ${styles.center}`}>※ 数値はデモ用の例示です。</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Why Lumina</p>
          <h2 className={styles.h2}>働きやすさのために</h2>
          <div className={styles.points}>
            {recruitPoints.map((p, i) => (
              <article key={p.title} className={styles.point}>
                <span className={styles.serviceNo}>0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.kicker}>A Day</p>
          <h2 className={styles.h2}>看護師の1日</h2>
          <div className={styles.dayWrap}>
            <ol className={styles.day}>
              {day.map((d) => (
                <li key={d.time}>
                  <time>{d.time}</time>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Photo label="利用者さん宅でタブレットに記録する様子" tone="apricot" className={styles.dayPhoto} />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Jobs</p>
          <h2 className={styles.h2}>募集職種</h2>
          <div className={styles.jobs}>
            {jobs.map((j) => (
              <article key={j.role + j.type} className={styles.job}>
                <div className={styles.jobHead}>
                  <h3>{j.role}</h3>
                  <span className={styles.tag}>{j.type}</span>
                </div>
                <p className={styles.salary}>{j.salary}</p>
                <p>{j.detail}</p>
                <ul className={styles.jobTags}>
                  {j.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={`${styles.note} ${styles.center}`}>※ 給与・条件はデモ用の例示で、実際の求人ではありません。</p>
        </div>
      </section>

      <section id="entry" className={styles.section}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <p className={styles.kicker}>Entry</p>
          <h2 className={styles.h2}>選考の流れ</h2>
          <ol className={styles.selection}>
            {selection.map((s, i) => (
              <li key={s}>
                <span>{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <EntryForm />
        </div>
      </section>
    </>
  );
}
