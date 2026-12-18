import type { Metadata } from "next";
import { Yuji_Syuku, Zen_Old_Mincho } from "next/font/google";
import type { CSSProperties } from "react";
import s from "./d.module.css";
import DemoBar from "../../_shared/DemoBar";
import Reveal from "../../_shared/Reveal";
import CountUp from "../../_shared/CountUp";
import Illust from "../../_shared/Illust";
import InView from "./InView";
import { flow, news, office, prices, services, stats, strengths } from "../_shared/data";

export const metadata: Metadata = { title: "D案 Wa Modern | ソラノ会計事務所（デモ）" };

const mincho = Zen_Old_Mincho({ weight: ["400", "700", "900"], subsets: ["latin"], preload: false, display: "swap" });
const fude = Yuji_Syuku({ weight: "400", subsets: ["latin"], preload: false, display: "swap", variable: "--fude" });

const kanji = ["一", "二", "三", "四", "五", "六"];
const obi = ["相続税の申告", "生前贈与のご相談", "遺言・遺産分割", "自社株の評価", "後継者への承継計画", "不動産の評価", "二次相続の試算"];
const worries = [
  "親の財産がどれくらいあるのか、把握できていない",
  "相続税がかかるのか、まず知りたい",
  "家族が揉めないように、今のうちに準備したい",
  "会社を子どもに継がせたいが、株の評価が心配",
];

// 縦書きの見出し。一文字ずつ現れる（delay はミリ秒）
function Tate({ text, base = 0, step = 110, className = "" }: { text: string; base?: number; step?: number; className?: string }) {
  return (
    <span className={`${s.tate} ${className}`} aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} aria-hidden="true" className={s.ch} style={{ animationDelay: `${base + i * step}ms` } as CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  );
}

function SecHead({ ja, en }: { ja: string; en: string }) {
  return (
    <InView className={s.secHead} onClass={s.on}>
      <Tate text={ja} />
      <span className={s.secEn}>{en}</span>
      <span className={s.secSeal} aria-hidden="true">印</span>
    </InView>
  );
}

export default function DesignD() {
  return (
    <div className={`${s.site} ${mincho.className} ${fude.variable}`}>
      <DemoBar industry="accounting" current="d" />

      <header className={s.header}>
        <a href="#top" className={s.logo}>
          <span className={s.logoSeal} aria-hidden="true">空</span>
          <span>
            <small>税理士法人（デモ）</small>
            {office.name}
          </span>
        </a>
        <nav className={s.nav}>
          <a href="#souzoku">相続・承継</a>
          <a href="#services">業務案内</a>
          <a href="#price">顧問料</a>
          <a href="#flow">ご相談の流れ</a>
          <a href="#contact" className={s.navCta}>ご相談</a>
        </nav>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.seigaiha} aria-hidden="true" />
        <div className={`${s.ink} ${s.ink1}`} aria-hidden="true" />
        <div className={`${s.ink} ${s.ink2}`} aria-hidden="true" />
        <div className={`${s.ink} ${s.ink3}`} aria-hidden="true" />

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
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="業務のご案内" en="Services" />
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
        </div>
      </section>

      <section id="contact" className={s.cta}>
        <div className={`${s.ink} ${s.inkCta}`} aria-hidden="true" />
        <div className={s.ctaInner}>
          <InView className={s.ctaTitleWrap} onClass={s.on}>
            <h2 className={s.ctaTitle}>
              <Tate text="まずは、" base={0} step={140} />
              <Tate text="お話から。" base={560} step={140} />
            </h2>
          </InView>
          <div className={s.ctaBody}>
            <p>
              初回のご相談は無料です。ご家族おそろいでも、おひとりでも。
              <br />
              オンラインでの面談も承っております。
            </p>
            <p className={s.ctaTel}>{office.tel}</p>
            <p className={s.ctaHours}>{office.hours}</p>
            <a href={`tel:${office.tel}`} className={s.btnShu}>お電話でご相談</a>
          </div>
          <InView className={s.ctaSealWrap} onClass={s.on}>
            <span className={s.ctaSeal} aria-hidden="true">
              空野
              <br />
              之印
            </span>
          </InView>
        </div>
      </section>

      <footer className={s.footer}>
        <p className={s.footerName}>{office.name}</p>
        <p>{office.address}</p>
        <p>
          TEL {office.tel}　{office.hours}
        </p>
        <p className={s.small}>※デモ用の架空の会社です。掲載の名称・住所・電話番号・料金はすべて例示です。</p>
        <p className={s.copy}>© {office.nameEn}</p>
      </footer>
    </div>
  );
}
