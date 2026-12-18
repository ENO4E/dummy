import type { Metadata } from "next";
import s from "../c.module.css";
import Reveal from "../../../_shared/Reveal";
import Illust from "../../../_shared/Illust";
import Tilt from "../Tilt";
import { PageHero, SecHead } from "../parts";
import { flow, prices, services } from "../../_shared/data";

export const metadata: Metadata = { title: "サービス | C案 Startup Gradient | ソラノ会計事務所（デモ）" };

const icons = ["📊", "🧾", "🚀", "🌱", "☁️", "💴"];
const includes = [
  ["月次レポート", "チャット相談", "節税の提案"],
  ["決算書の作成", "電子申告", "納税スケジュール"],
  ["法人化の試算", "各種届出", "融資の計画書"],
  ["相続税の試算", "自社株の評価", "承継の計画"],
  ["会計ソフトの選定", "明細の自動取込", "請求書の電子化"],
  ["給与計算", "年末調整", "法定調書"],
];

// プランごとの対応範囲（デモ用の例示）
const features = [
  { name: "チャットでの相談", on: [true, true, true] },
  { name: "クラウド会計の導入支援", on: [true, true, true] },
  { name: "月次の試算表", on: [false, true, true] },
  { name: "決算・申告", on: [true, true, true] },
  { name: "月次のオンライン面談", on: [false, true, true] },
  { name: "経営会議への同席", on: [false, false, true] },
];

const bento = [
  { icon: "⚡", title: "即レスのチャット", text: "営業時間内なら、ほとんどの質問にその日のうちに返信します。", wide: true },
  { icon: "🔗", title: "明細の自動連携", text: "銀行・カードの明細を自動で取り込み、入力の手間を減らします。" },
  { icon: "📱", title: "スマホで完結", text: "領収書は撮るだけ。書類の郵送は不要です。" },
  { icon: "📈", title: "数字の見える化", text: "売上と利益の推移をグラフでお届け。次の一手を一緒に考えます。", wide: true },
];

export default function Services() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="成長のフェーズごとに、"
        grad="ちょうどいい支援を。"
        crumb="Services"
        lead="創業期の手続きから、毎月の経理・決算、そして事業承継まで。必要なサポートだけを組み合わせてご利用いただけます。"
      />

      <section className={s.section}>
        <SecHead kicker="All Services">
          6つの<span className={s.gradText}>サービス</span>
        </SecHead>
        <div className={s.svcGrid}>
          {services.map((v, i) => (
            <Reveal key={v.title} variant="up" delay={(i % 3) * 100}>
              <Tilt className={`${s.glass} ${s.svcCard} ${i === 2 ? s.svcFeatured : ""}`}>
                <span className={s.svcIcon} aria-hidden="true">{icons[i]}</span>
                {i === 2 && <span className={s.badge}>人気No.1</span>}
                <h3>{v.title}</h3>
                <p className={s.svcSummary}>{v.summary}</p>
                <p className={s.svcDetail}>{v.detail}</p>
                <ul className={s.chips}>
                  {includes[i].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <SecHead kicker="How we work">
          オンラインで、<span className={s.gradText}>速く・軽く</span>。
        </SecHead>
        <div className={s.bento}>
          {bento.map((b, i) => (
            <Reveal key={b.title} variant="zoom" delay={i * 110} className={b.wide ? s.bentoWide : ""}>
              <div className={`${s.glass} ${s.bentoCard}`}>
                <span className={s.bentoIcon} aria-hidden="true">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal variant="zoom" delay={480} className={s.bentoArt}>
            <Illust src="accounting/laptop" alt="ノートパソコンで帳簿を確認する様子" className={s.bentoImg} />
          </Reveal>
        </div>
      </section>

      <section id="compare" className={s.section}>
        <SecHead kicker="Compare">
          プランの<span className={s.gradText}>対応範囲</span>
        </SecHead>
        <Reveal variant="up" className={s.compareWrap}>
          <table className={s.compare}>
            <thead>
              <tr>
                <th scope="col">内容</th>
                {prices.map((p, i) => (
                  <th key={p.plan} scope="col" className={i === 1 ? s.compareHot : ""}>
                    {p.plan}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((f) => (
                <tr key={f.name}>
                  <th scope="row">{f.name}</th>
                  {f.on.map((on, i) => (
                    <td key={i} className={i === 1 ? s.compareHot : ""}>
                      {on ? <span className={s.yes}>✓</span> : <span className={s.no}>—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className={s.caution}>※ 対応範囲はデモ用の例示です。ご相談のうえで調整できます。</p>
      </section>

      <section className={s.section}>
        <SecHead kicker="Flow">
          ご契約までの<span className={s.gradText}>4ステップ</span>
        </SecHead>
        <ol className={s.flow}>
          {flow.map((v, i) => (
            <Reveal key={v.step} variant="up" delay={i * 120}>
              <li className={`${s.glass} ${s.flowItem}`}>
                <span className={s.flowStep}>{v.step}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
