import type { Metadata } from "next";
import Link from "next/link";
import s from "../i.module.css";
import Reveal from "../../../_shared/Reveal";
import CountUp from "../../../_shared/CountUp";
import Show from "../Show";
import { BackCover, Columns, Flip, Folio, Opener, Photo } from "../parts";
import { news, station } from "../../_shared/data";

export const metadata: Metadata = { title: "ステーション | I案 Photo Magazine" };

const values = [
  { en: "Slowly", word: "ゆっくり", text: "急がせない。その方の言葉が出てくるまで待ちます。" },
  { en: "Carefully", word: "ていねいに", text: "小さな変化も見のがさず、記録して、チームで分かち合います。" },
  { en: "Together", word: "いっしょに", text: "ご本人・ご家族・主治医・ケアマネジャーと、同じ方向を向いて。" },
];

const history = [
  { year: "2018", text: "サンプル区デモ町で開設。看護師4名でスタート" },
  { year: "2020", text: "理学療法士・作業療法士が加わり、訪問リハビリを開始" },
  { year: "2022", text: "小児の訪問看護をはじめる。24時間の電話体制を強化" },
  { year: "2024", text: "タブレットでの記録を導入し、訪問先で記録が完結" },
  { year: "2026", text: "スタッフ18名に。地域の介護者向け勉強会を定期開催" },
];

const info = [
  ["事業所名", station.name],
  ["所在地", station.address],
  ["電話", `${station.tel}（デモ用の架空の番号）`],
  ["受付時間", station.hours],
  ["訪問エリア", station.area],
  ["職員", "看護師12名・理学療法士4名・作業療法士2名（例）"],
];

export default function DesignIAbout() {
  return (
    <>
      <Opener
        no="38"
        en="About"
        label="ステーション"
        title={"編集後記に、\nかえて。"}
        lead="ルミナ訪問看護ステーションは、2018年にこの町で生まれた小さなステーションです。地域のかかりつけ医やケアマネジャーと手を取り合い、在宅での療養を支えています。（沿革などはすべて架空です）"
        img="/images/nursing-real/scene-consult.svg"
        alt="ご家族と看護師が相談している様子（イメージ・架空の人物）"
        credit="Photo: 写実寄りのイラスト（架空の人物）"
      />

      {/* 管理者のことば */}
      <section className={s.section}>
        <Folio no="39" en="Editor's letter" label="管理者のことば" />
        <div className={s.interview}>
          <Photo
            src="/images/nursing-real/staff-manager.svg"
            alt="管理者の看護師 Mさん（イメージ・架空の人物）"
            fig="Fig.01"
            caption="管理者 Mさん。訪問看護歴20年。（架空の人物）"
            tall
            pos="50% 32%"
            className={s.interviewImg}
          />
          <div>
            <p className={s.kicker}>Letter from the manager</p>
            <Flip text={"台所の匂いも、\n看護の手がかり。"} className={s.h2} />
            <Columns>
              <p className={s.dropcap}>
                病院で働いていたころ、退院していく方の背中を見送りながら「この方は、家でどんなふうに暮らすのだろう」とよく考えていました。
              </p>
              <p>
                訪問看護をはじめて、その答えを毎日教えてもらっています。台所の匂い、壁のカレンダー、窓から見える庭。そのすべてが、その方の「らしさ」です。
              </p>
              <p>
                私たちは、その暮らしの色を消さないように、そっと看護を重ねていきたいと思っています。どうぞ、気軽に声をかけてください。
              </p>
            </Columns>
            <p className={s.sign}>管理者　M（架空の人物）</p>
          </div>
        </div>
      </section>

      {/* 大切にしていること */}
      <section className={`${s.section} ${s.dark}`}>
        <Folio no="40" en="Philosophy" label="大切にしていること" />
        <div className={s.values}>
          {values.map((v, i) => (
            <Reveal key={v.en} delay={i * 160} variant="up">
              <div className={s.value}>
                <p className={s.valueEn}>{v.en}</p>
                <Flip as="h3" text={v.word} className={s.valueWord} delay={200} />
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 沿革と数字 */}
      <section className={s.section}>
        <Folio no="41" en="History" label="あゆみ" />
        <div className={s.historyWrap}>
          <Show as="ol" className={s.history}>
            {history.map((h, i) => (
              <li key={h.year} style={{ transitionDelay: `${i * 120}ms` }}>
                <span className={s.historyYear}>{h.year}</span>
                <span>{h.text}</span>
              </li>
            ))}
          </Show>
          <div className={s.numbersSmall}>
            {[
              { to: 12, unit: "nurses", label: "看護師" },
              { to: 6, unit: "therapists", label: "リハビリ職" },
              { to: 85, unit: "%", label: "訪問看護5年以上" },
            ].map((n, i) => (
              <Show key={n.unit} className={s.number} style={{ transitionDelay: `${i * 120}ms` }}>
                <p className={s.numberValue}><CountUp to={n.to} /></p>
                <p className={s.numberUnit}>{n.unit}</p>
                <p className={s.numberLabel}>{n.label}</p>
              </Show>
            ))}
          </div>
        </div>
        <p className={s.note}>※沿革・人数はデモ用の架空の例示です</p>
      </section>

      {/* 事業所データとアクセス */}
      <section className={`${s.section} ${s.cream}`} id="access">
        <Folio no="42" en="Data & Access" label="事業所のご案内" />
        <div className={s.access}>
          <Reveal variant="left">
            <dl className={s.data}>
              {info.map(([k, v]) => (
                <div key={k} className={s.dataRow}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Show className={s.map}>
            <svg viewBox="0 0 400 300" role="img" aria-label="事業所までの地図（架空）">
              <path className={s.mapLine} d="M0 160 H400 M220 0 V300 M0 60 C 120 80, 260 40, 400 70" pathLength={1} />
              <path className={s.mapRiver} d="M0 250 C 100 230, 180 280, 260 250 S 360 230, 400 240" pathLength={1} />
              <rect className={s.mapStation} x="40" y="150" width="70" height="20" />
              <circle className={s.mapPin} cx="290" cy="120" r="10" />
              <circle className={s.mapPulse} cx="290" cy="120" r="10" />
              <text x="308" y="116">LUMINA</text>
              <text x="40" y="140">デモ駅</text>
              <text x="120" y="200">徒歩8分</text>
            </svg>
            <p className={s.caption}><b>Map</b>デモ駅から徒歩8分（架空の地図です）</p>
          </Show>
        </div>
      </section>

      {/* お知らせ */}
      <section className={s.section}>
        <Folio no="44" en="Information" label="お知らせ" />
        <div className={s.newsList}>
          {news.map((n, i) => (
            <Reveal key={n.title} delay={i * 100}>
              <p className={s.newsItem}>
                <time>{n.date}</time>
                <span className={s.newsLabel}>{n.label}</span>
                <span className={s.newsTitle}>{n.title}</span>
              </p>
            </Reveal>
          ))}
        </div>
        <p className={s.more}><Link href="/hp/nursing/recruit/" className={s.readMore}>採用情報 — P.46</Link></p>
      </section>

      <BackCover />
    </>
  );
}
