import type { Metadata } from "next";
import s from "../c.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import Tilt from "../Tilt";
import { PageHero, SecHead } from "../parts";
import { services } from "../../_shared/data";

export const metadata: Metadata = { title: "創業支援プログラム | C案 Startup Gradient | ソラノ会計事務所（デモ）" };

// 架空の創業支援の流れ
const roadmap = [
  { label: "Day 0", title: "法人化の判断", text: "個人と法人、どちらが合うかを売上の見込みからシミュレーション。設立の時期も一緒に決めます。" },
  { label: "Week 1", title: "設立の準備", text: "定款作成のサポートと、資本金・決算月の決め方をアドバイス。" },
  { label: "Week 2", title: "各種届出", text: "税務署・自治体などへの届出をまとめてサポート。漏れがないようチェックリストで管理します。" },
  { label: "Month 1", title: "創業融資", text: "事業計画書と資金繰り表をつくり、金融機関との面談の準備まで。" },
  { label: "Month 3", title: "経理の仕組みづくり", text: "クラウド会計と明細の自動連携を設定し、毎月の記帳を最小限に。" },
  { label: "Year 1", title: "最初の決算", text: "初年度の決算・申告まで伴走。2年目からの節税の打ち手もご提案します。" },
];

// 法人化の比較（デモ用のイメージ。数値ではなく傾向を示す）
const bars = [
  { label: "売上が小さいうち", a: 40, b: 58 },
  { label: "売上が伸びてきたら", a: 70, b: 62 },
  { label: "利益が大きくなったら", a: 92, b: 66 },
];

const checklist = ["会社の名前（商号）と事業目的", "本店の所在地", "資本金の額と出資者", "決算月", "役員の構成と役員報酬", "最初の1年の売上・経費の見込み"];

const faqs = [
  { q: "まだ起業するか迷っている段階でも相談できますか？", a: "はい。法人化するかどうか、いつ始めるかの段階からご相談いただけます。" },
  { q: "創業融資は必ず受けたほうがいいですか？", a: "事業によります。資金繰りの見通しを立てたうえで、必要な場合だけご提案します。" },
  { q: "会計ソフトをまだ決めていません。", a: "事業の内容と使い方に合わせて、一緒に選ぶところからお手伝いします。" },
];

export default function Startup() {
  return (
    <>
      <PageHero
        kicker="Startup Program"
        title="設立から最初の決算まで、"
        grad="ワンチームで伴走。"
        crumb="Startup"
        lead={services[2].detail}
      />

      <section className={s.startup}>
        <div className={s.startupInner}>
          <Reveal variant="left" className={s.startupText}>
            <p className={s.kicker}>/ Roadmap</p>
            <h2 className={s.h2Light}>
              起業1年目の
              <br />
              ロードマップ
            </h2>
            <p className={s.startupLead}>
              決めることだらけの最初の1年。やることを順番に並べ、担当者がチャットで即レスしながら一つずつ片付けていきます。
            </p>
            <Illust src="accounting/seminar" alt="創業セミナーの様子" className={s.startupImg} />
          </Reveal>
          <ol className={s.timeline}>
            {roadmap.map((v, i) => (
              <Reveal key={v.label} variant="right" delay={i * 120}>
                <li>
                  <span className={s.tlLabel}>{v.label}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.section}>
        <SecHead kicker="Simulation">
          法人化の<span className={s.gradText}>タイミング</span>
        </SecHead>
        <div className={s.simGrid}>
          <Reveal variant="up" className={`${s.glass} ${s.sim}`}>
            <div className={s.simLegend}>
              <span className={s.legA}>個人のままの税負担</span>
              <span className={s.legB}>法人にした場合</span>
            </div>
            {bars.map((b, i) => (
              <div key={b.label} className={s.simRow}>
                <p>{b.label}</p>
                <span className={s.barA} style={{ width: `${b.a}%`, animationDelay: `${i * 200}ms` }} />
                <span className={s.barB} style={{ width: `${b.b}%`, animationDelay: `${i * 200 + 120}ms` }} />
              </div>
            ))}
            <p className={s.simNote}>※ 傾向を示すデモ用のイメージです。実際の判断は個別に試算します。</p>
          </Reveal>
          <Reveal variant="right" delay={150}>
            <div className={s.simText}>
              <h3>「いつ法人にするか」を、数字で決める。</h3>
              <p>
                売上や利益の見込みによって、個人と法人のどちらが有利かは変わります。社会保険や役員報酬も含めて比べ、納得できるタイミングで設立しましょう。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={s.section}>
        <SecHead kicker="Checklist">
          設立前に<span className={s.gradText}>決めておくこと</span>
        </SecHead>
        <ul className={s.checkGrid}>
          {checklist.map((c, i) => (
            <li key={c}>
              <Reveal variant="zoom" delay={(i % 3) * 110}>
                <Tilt className={`${s.glass} ${s.checkItem}`} max={10}>
                  <span className={s.checkNo}>{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section}>
        <SecHead kicker="FAQ">
          創業期の<span className={s.gradText}>よくある質問</span>
        </SecHead>
        <div className={s.faq}>
          {faqs.map((f, i) => (
            <Reveal key={f.q} variant="up" delay={i * 100}>
              <details className={`${s.glass} ${s.faqItem}`}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
