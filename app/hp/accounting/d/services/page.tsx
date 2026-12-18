import type { Metadata } from "next";
import Link from "next/link";
import s from "../d.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import InView from "../InView";
import { PageHero, SecHead, kanji } from "../parts";
import { flow, prices, services } from "../../_shared/data";

export const metadata: Metadata = { title: "業務のご案内・顧問料 | D案 Wa Modern | ソラノ会計事務所（デモ）" };

// 各業務の主な内容（デモ用の例示）
const details = [
  ["月次の帳簿の確認と試算表", "節税・資金繰りのご相談", "税務調査の立会い"],
  ["決算書・勘定科目内訳書の作成", "法人税・地方税・消費税の申告", "個人の確定申告"],
  ["法人にするかどうかの試算", "設立届出一式の作成", "創業融資の事業計画づくり"],
  ["相続税の試算と申告", "生前贈与・遺言のご相談", "自社株の評価と承継計画"],
  ["クラウド会計の選定と設定", "銀行・カード明細の自動取込", "インボイス・電子帳簿保存法への対応"],
  ["毎月の給与・賞与の計算", "源泉所得税の納付書の作成", "年末調整・法定調書・償却資産申告"],
];
const illusts = ["desk", "laptop", "handshake", "consult", "laptop", "team"];

// 顧問料に含まれるもの（デモ用の例示）
const included = [
  { title: "担当税理士との面談", text: "年に数回、または毎月。オンラインでも承ります。" },
  { title: "電話・メールでのご相談", text: "回数の制限はございません。気がかりはその都度お尋ねください。" },
  { title: "税制改正のお知らせ", text: "お客さまに関わる改正だけを、わかりやすくまとめてお届けします。" },
  { title: "税務調査の立会い", text: "顧問先さまの調査には、担当税理士が立ち会います。" },
];

// 一年の暦（和風月名と、その月の主な税務）
const koyomi = [
  { m: "睦月", n: "一月", t: "法定調書・償却資産申告" },
  { m: "如月", n: "二月", t: "確定申告の準備" },
  { m: "弥生", n: "三月", t: "確定申告の期限" },
  { m: "卯月", n: "四月", t: "新年度の計画づくり" },
  { m: "皐月", n: "五月", t: "三月決算法人の申告" },
  { m: "水無月", n: "六月", t: "住民税の特別徴収" },
  { m: "文月", n: "七月", t: "源泉所得税の納付（納期の特例）" },
  { m: "葉月", n: "八月", t: "中間申告の確認" },
  { m: "長月", n: "九月", t: "上半期の振り返り" },
  { m: "神無月", n: "十月", t: "年末調整の準備" },
  { m: "霜月", n: "十一月", t: "決算前の節税のご相談" },
  { m: "師走", n: "十二月", t: "年末調整" },
];

export default function Services() {
  return (
    <>
      <PageHero
        title="業務のご案内"
        en="Services & Fees"
        kicker="業務のご案内・顧問料"
        crumb="業務のご案内・顧問料"
        lead="日々の帳簿から年に一度の決算、会社の設立、そして次の代への承継まで。六つの業務を、同じ担当者が一貫してお手伝いいたします。"
      />

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="六つの業務" en="Our Services" />
          <div className={s.svcRows}>
            {services.map((v, i) => (
              <Reveal key={v.title} variant="up" delay={80}>
                <article className={s.svcRow}>
                  <span className={s.svcRowNo} aria-hidden="true">{kanji[i]}</span>
                  <div className={s.svcRowBody}>
                    <h3>{v.title}</h3>
                    <p className={s.svcRowSum}>{v.summary}</p>
                    <p>{v.detail}</p>
                    <ul>
                      {details[i].map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <Illust src={`accounting/${illusts[i]}`} alt={`${v.title}のイメージ（仮のイラスト）`} className={s.svcRowImg} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="fees" className={`${s.section} ${s.paperBg}`}>
        <div className={s.secGrid}>
          <SecHead ja="顧問料の目安" en="Fees" />
          <div className={s.feeWrap}>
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
              <p className={s.small}>※金額はデモ用の例示です。事業の内容をうかがい、事前に書面でお見積りいたします。</p>
            </div>
            <div>
              <p className={s.includedTitle}>顧問料に含まれるもの</p>
              <ul className={s.vows}>
                {included.map((v, i) => (
                  <Reveal key={v.title} variant="right" delay={i * 120}>
                    <li className={s.vowsTight}>
                      <span className={s.promiseNo}>其の{kanji[i]}</span>
                      <strong>{v.title}</strong>
                      <span>{v.text}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="一年の暦" en="Calendar" />
          <div>
            <Reveal variant="fade">
              <p className={s.philoBig}>季節ごとの税のことを、先回りしてお知らせします。</p>
            </Reveal>
            <InView className={s.koyomi} onClass={s.on} threshold={0.15}>
              {koyomi.map((k, i) => (
                <div key={k.m} className={s.koyomiItem} style={{ animationDelay: `${i * 90}ms` }}>
                  <span className={s.koyomiName}>{k.m}</span>
                  <span className={s.koyomiNum}>{k.n}</span>
                  <span className={s.koyomiText}>{k.t}</span>
                </div>
              ))}
            </InView>
            <p className={s.small}>※一般的な目安です。決算月や手続きの状況により異なります。</p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sumiBg}`}>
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

      <section className={s.section}>
        <div className={s.secGrid}>
          <SecHead ja="次のご案内" en="Next" />
          <div className={s.pair}>
            <Reveal variant="up">
              <Link href="/hp/accounting/d/inheritance/" className={s.nextCard}>
                <span className={s.nextKanji} aria-hidden="true">継</span>
                <span className={s.nextEn}>Inheritance</span>
                <strong>相続・事業承継のご案内</strong>
                <span>相続の期限、生前にできること、承継の進め方。</span>
              </Link>
            </Reveal>
            <Reveal variant="up" delay={160}>
              <Link href="/hp/accounting/d/about/" className={s.nextCard}>
                <span className={s.nextKanji} aria-hidden="true">所</span>
                <span className={s.nextEn}>About</span>
                <strong>事務所のご案内・アクセス</strong>
                <span>代表のあいさつ、スタッフ、交通のご案内。</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
