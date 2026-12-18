import type { Metadata } from "next";
import Link from "next/link";
import s from "./d.module.css";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import InView from "./InView";
import { Kinpaku, SecHead, Tate, kanji } from "./parts";
import { flow, news, office, prices, services, stats, strengths } from "../_shared/data";

export const metadata: Metadata = { title: "D案 Wa Modern | ソラノ会計事務所（デモ）" };

const obi = ["相続税の申告", "生前贈与のご相談", "遺言・遺産分割", "自社株の評価", "後継者への承継計画", "不動産の評価", "二次相続の試算"];
const worries = [
  "親の財産がどれくらいあるのか、把握できていない",
  "相続税がかかるのか、まず知りたい",
  "家族が揉めないように、今のうちに準備したい",
  "会社を子どもに継がせたいが、株の評価が心配",
];

export default function DesignD() {
  return (
    <>
      <section id="top" className={s.hero}>
        <div className={s.seigaiha} aria-hidden="true" />
        <div className={`${s.ink} ${s.ink1}`} aria-hidden="true" />
        <div className={`${s.ink} ${s.ink2}`} aria-hidden="true" />
        <div className={`${s.ink} ${s.ink3}`} aria-hidden="true" />
        <Kinpaku />
        <svg className={s.fude} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 38 C 180 18 340 46 520 30 S 860 14 1040 28 S 1170 34 1190 26" />
        </svg>

        <div className={s.heroInner}>
          <div className={s.heroArt}>
            <svg className={s.enso} viewBox="0 0 200 200" aria-hidden="true">
              <path d="M100 14 C 160 12 188 60 186 104 C 184 152 142 188 98 186 C 50 184 14 146 16 100 C 18 60 46 26 88 16" />
            </svg>
            <Illust src="accounting/handshake" alt="ご家族と税理士が握手をする様子（仮のイラスト）" className={s.heroImg} />
            <span className={s.heroStamp} aria-hidden="true">
              守<br />継
            </span>
          </div>

          <h1 className={s.heroTitle}>
            <Tate text="家族の想いを、" base={300} />
            <Tate text="次の代へ。" base={300 + 7 * 110} />
          </h1>

          <div className={s.heroText}>
            <p className={s.heroKicker}>相続・事業承継・資産のこと</p>
            <p className={s.heroLead}>
              ご家族が築いてきた財産と、大切に育ててきた会社。
              <br />
              税の専門家として、それを次の世代へ「揉めずに・損なく」引き継ぐお手伝いをいたします。
            </p>
            <div className={s.heroBtns}>
              <a href="#contact" className={s.btnShu}>無料で相談する</a>
              <a href="#souzoku" className={s.btnLine}>相続・承継について</a>
            </div>
            <p className={s.heroTel}>
              <small>お電話</small> {office.tel}
            </p>
          </div>
        </div>
      </section>

      <div className={s.obi} aria-hidden="true">
        <div className={s.obiTrack}>
          {[...obi, ...obi].map((w, i) => (
            <span key={i}>
              {w}
              <i>◆</i>
            </span>
          ))}
        </div>
      </div>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="守るという仕事" en="Our Philosophy" />
          <div className={s.philo}>
            <Reveal variant="fade">
              <p className={s.philoBig}>
                財産を守ることは、
                <br />
                家族の暮らしと、
                <br />
                その先の時間を守ること。
              </p>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <p className={s.body}>
                {office.name}は{office.founded}の開業以来、地域の中小企業とそのご家族に寄り添ってまいりました。
                相続は一生に何度もあることではありません。だからこそ、わからないことは何度でもお尋ねください。
                ご家族の事情に合わせて、いちばん穏やかな道筋を一緒に考えます。
              </p>
              <Link href="/hp/accounting/d/about/" className={s.moreLink}>
                事務所のご案内・アクセス
              </Link>
            </Reveal>
            <Reveal variant="clip" delay={300}>
              <Illust src="accounting/consult" alt="面談でご相談を伺う様子（仮のイラスト）" className={s.philoImg} />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="souzoku" className={`${s.section} ${s.sumiBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="相続と事業承継" en="Inheritance & Succession" />
          <div>
            <div className={s.pair}>
              <Reveal variant="up">
                <article className={s.pairCard}>
                  <span className={s.pairKanji}>相</span>
                  <h3>相続税のご相談・申告</h3>
                  <p>{services[3].summary}</p>
                  <ul>
                    <li>相続税がかかるかどうかの試算</li>
                    <li>財産目録の作成と土地・株式の評価</li>
                    <li>遺産分割のご相談と申告書の作成</li>
                    <li>税務調査への対応</li>
                  </ul>
                </article>
              </Reveal>
              <Reveal variant="up" delay={180}>
                <article className={s.pairCard}>
                  <span className={s.pairKanji}>承</span>
                  <h3>事業承継・自社株対策</h3>
                  <p>{services[3].detail}</p>
                  <ul>
                    <li>自社株の評価と、評価を下げる対策</li>
                    <li>後継者への贈与・譲渡の比較</li>
                    <li>事業承継税制のご検討</li>
                    <li>承継計画書の作成</li>
                  </ul>
                </article>
              </Reveal>
            </div>

            <Reveal variant="fade" delay={200}>
              <div className={s.worries}>
                <p className={s.worriesTitle}>このようなお悩み、ございませんか。</p>
                <ul>
                  {worries.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <p className={s.worriesNote}>ひとつでも当てはまれば、まずは初回無料の面談でお話をお聞かせください。</p>
                <Link href="/hp/accounting/d/inheritance/" className={s.moreLink}>
                  相続・事業承継のくわしいご案内
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="業務のご案内" en="Services" />
          <div>
          <div className={s.svc}>
            {services.map((v, i) => (
              <Reveal key={v.title} variant="up" delay={i * 90}>
                <article className={s.svcCard}>
                  <span className={s.svcNum}>{kanji[i]}</span>
                  <h3>{v.title}</h3>
                  <p>{v.summary}</p>
                  <span className={s.svcCorner} aria-hidden="true" />
                </article>
              </Reveal>
            ))}
          </div>
          <Link href="/hp/accounting/d/services/" className={`${s.moreLink} ${s.moreRight}`}>
            業務のくわしいご案内・顧問料
          </Link>
          </div>
        </div>
      </section>

      <section className={s.numbers}>
        <div className={s.seigaihaSoft} aria-hidden="true" />
        <InView className={s.numbersInner} onClass={s.on}>
          {stats.map((v, i) => (
            <Reveal key={v.label} variant="zoom" delay={i * 120}>
              <div className={s.num}>
                <svg className={s.numRing} viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" />
                </svg>
                <p className={s.numVal}>
                  <CountUp to={v.value} />
                  <small>{v.unit}</small>
                </p>
                <p className={s.numLabel}>{v.label}</p>
              </div>
            </Reveal>
          ))}
        </InView>
      </section>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="三つの約束" en="Our Promise" />
          <div className={s.promise}>
            {strengths.map((v, i) => (
              <Reveal key={v.title} variant="right" delay={i * 150}>
                <div className={s.promiseItem}>
                  <span className={s.promiseNo}>其の{kanji[i]}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal variant="clip" delay={200}>
              <Illust src="accounting/desk" alt="書類を確認する税理士の机（仮のイラスト）" className={s.promiseImg} />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="price" className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="顧問料の目安" en="Fees" />
          <div className={s.menu}>
            {prices.map((p, i) => (
              <Reveal key={p.plan} variant="up" delay={i * 120}>
                <div className={s.menuRow}>
                  <span className={s.menuPlan}>{p.plan}</span>
                  <span className={s.menuDots} aria-hidden="true" />
                  <span className={s.menuPrice}>{p.price}</span>
                  <span className={s.menuNote}>{p.note}</span>
                </div>
              </Reveal>
            ))}
            <p className={s.small}>※ 相続税申告の報酬は財産額によりお見積りいたします。金額はデモ用の例示です。</p>
            <Link href="/hp/accounting/d/services/#fees" className={s.moreLink}>
              顧問料に含まれるもの
            </Link>
          </div>
        </div>
      </section>

      <section id="flow" className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="ご相談の流れ" en="Flow" />
          <InView className={s.flow} onClass={s.on}>
            <svg className={s.flowLine} viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 10 C 120 2 220 18 340 10 S 580 2 700 10 S 900 18 1000 10" />
            </svg>
            <ol>
              {flow.map((f, i) => (
                <li key={f.step} style={{ animationDelay: `${400 + i * 250}ms` }}>
                  <span className={s.flowNum}>{kanji[i]}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ol>
          </InView>
        </div>
      </section>

      <section className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="お知らせ" en="News" />
          <div>
          <ul className={s.news}>
            {news.map((n, i) => (
              <Reveal key={n.title} variant="left" delay={i * 90}>
                <li>
                  <time>{n.date}</time>
                  <span className={s.newsLabel}>{n.label}</span>
                  <span>{n.title}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <Link href="/hp/accounting/d/column/" className={`${s.moreLink} ${s.moreRight}`}>
            お知らせ・コラムをすべて見る
          </Link>
          </div>
        </div>
      </section>
    </>
  );
}
