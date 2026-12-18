import Link from "next/link";
import styles from "../nursing.module.css";
import Photo from "../Photo";
import { flow, news, services, station, voices } from "../../_shared/data";

export default function NursingTop() {
  return (
    <>
      {/* ヒーロー：何の事業かを最初の1画面で伝える */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroBody}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              訪問看護ステーション ／ {station.area}
            </p>
            <h1 className={styles.heroTitle}>
              看護師が、
              <br />
              <span className={styles.heroMark}>あなたの家</span>に
              <br />
              伺います。
            </h1>
            <p className={styles.heroLead}>
              病気や障がいがあっても、住み慣れた家で、その人らしく。
              <br />
              私たちは看護師・リハビリ職がご自宅を訪問し、医療的ケアと暮らしを支える訪問看護ステーションです。
            </p>
            <ul className={styles.heroChips}>
              <li>医療的ケア</li>
              <li>リハビリ</li>
              <li>ターミナルケア</li>
              <li>24時間対応</li>
            </ul>
          </div>

          <div className={styles.heroVisual}>
            <Photo label="利用者さんのご自宅で血圧を測る看護師" tone="peach" className={styles.heroPhotoMain} />
            <Photo label="自転車で訪問に向かうスタッフ" tone="apricot" className={styles.heroPhotoSub} />
            <div className={`${styles.floatCard} ${styles.floatA}`}>
              <span className={styles.floatIcon}>☎</span>
              <div>
                <strong>24時間 365日</strong>
                <span>緊急時の電話相談・訪問</span>
              </div>
            </div>
            <div className={`${styles.floatCard} ${styles.floatB}`}>
              <span className={styles.floatIcon}>♡</span>
              <div>
                <strong>看護師・PT・OT</strong>
                <span>多職種のチームで訪問</span>
              </div>
            </div>
          </div>
        </div>
        <a href="#about" className={styles.scroll}>
          <span>Scroll</span>
        </a>
      </section>

      {/* 訪問看護とは */}
      <section id="about" className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.about}>
            <div>
              <p className={styles.kicker}>About</p>
              <h2 className={styles.h2}>
                「家に帰りたい」を、
                <br />
                あきらめない。
              </h2>
              <p className={styles.body}>
                訪問看護は、看護師などがご自宅に伺い、主治医の指示のもとで看護やリハビリを行うサービスです。医療保険・介護保険のどちらでも利用できます。
              </p>
              <p className={styles.body}>
                私たちが大切にしているのは、処置の正確さと同じくらい、その人の暮らしのリズムや好きなことを知ること。台所の匂い、窓からの景色、家族の会話。家にはその人らしさが詰まっています。
              </p>
            </div>
            <div className={styles.aboutPhotos}>
              <Photo label="ご家族と談笑する看護師" tone="sand" />
              <Photo label="リビングでのリハビリの様子" tone="rose" />
            </div>
          </div>
        </div>
      </section>

      {/* できること */}
      <section id="services" className={`${styles.section} ${styles.sectionTint}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Services</p>
          <h2 className={styles.h2}>ご自宅でできること</h2>
          <div className={styles.services}>
            {services.map((s) => (
              <article key={s.no} className={styles.service}>
                <span className={styles.serviceNo}>{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* スタッフ・雰囲気 */}
      <section id="team" className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Our Team</p>
          <h2 className={styles.h2}>わたしたちのこと</h2>
          <p className={`${styles.body} ${styles.center}`}>
            看護師・理学療法士・作業療法士・事務スタッフ、あわせて15名（デモ用の架空の人数）のチームです。
          </p>
          <div className={styles.gallery}>
            <Photo label="朝のミーティング" tone="apricot" className={styles.gWide} />
            <Photo label="事業所の休憩スペース" tone="sand" />
            <Photo label="訪問カバンの中身" tone="peach" />
            <Photo label="スタッフの集合写真" tone="rose" className={styles.gWide} />
          </div>
          <div className={styles.voices}>
            {voices.map((v) => (
              <figure key={v.name} className={styles.voice}>
                <blockquote>「{v.text}」</blockquote>
                <figcaption>
                  {v.name}
                  <span>{v.years}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ご利用の流れ */}
      <section id="flow" className={`${styles.section} ${styles.sectionTint}`}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Flow</p>
          <h2 className={styles.h2}>ご利用の流れ</h2>
          <ol className={styles.flow}>
            {flow.map((f) => (
              <li key={f.step}>
                <span className={styles.flowStep}>{f.step}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
          <p className={`${styles.note} ${styles.center}`}>
            ご相談は {station.tel}（{station.hours}）まで。ケアマネジャー・病院の連携室からのご連絡も受け付けています。
          </p>
        </div>
      </section>

      {/* 採用バナー */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <Link href="/hp/nursing/recruit/" className={styles.recruitBanner}>
            <div>
              <p className={styles.kicker}>Recruit</p>
              <h2>一緒に、地域の暮らしを支えませんか。</h2>
              <p>看護師・理学療法士・作業療法士を募集しています。見学だけでも歓迎です。</p>
              <span className={styles.recruitLink}>採用情報を見る →</span>
            </div>
            <Photo label="笑顔で働くスタッフ" tone="peach" className={styles.recruitPhoto} />
          </Link>
        </div>
      </section>

      {/* お知らせ */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className={`${styles.inner} ${styles.narrow}`}>
          <p className={styles.kicker}>News</p>
          <h2 className={styles.h2}>お知らせ</h2>
          <ul className={styles.news}>
            {news.map((n) => (
              <li key={n.title}>
                <time>{n.date}</time>
                <span className={styles.tag}>{n.label}</span>
                <span>{n.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
