import type { Metadata } from "next";
import Link from "next/link";
import s from "../e.module.css";
import Reveal from "../../../_shared/Reveal";
import Estimator from "../Estimator";
import { PageHead, SecHead } from "../parts";
import { prices } from "../../_shared/data";

export const metadata: Metadata = { title: "料金 | E案 Data Dark | ソラノ会計事務所（デモ）" };

// プランごとの内容（デモ用の例示）
const features: { k: string; v: [boolean | string, boolean | string, boolean | string] }[] = [
  { k: "記帳の確認・試算表", v: ["四半期", "毎月", "毎月"] },
  { k: "決算・確定申告", v: [true, "別途", "別途"] },
  { k: "ダッシュボード共有", v: [true, true, true] },
  { k: "チャットでの相談", v: [true, true, true] },
  { k: "オンライン面談", v: ["年2回", "毎月", "毎月"] },
  { k: "月次訪問・経営会議", v: [false, false, true] },
  { k: "資金繰り表・予算管理", v: [false, true, true] },
  { k: "税務調査の立会い", v: [true, true, true] },
];

const spot = [
  { k: "法人の決算申告", v: "150,000円〜" },
  { k: "個人の確定申告（単発）", v: "50,000円〜" },
  { k: "年末調整", v: "20,000円 + 1名 1,500円" },
  { k: "会社設立サポート", v: "80,000円〜" },
  { k: "クラウド会計の導入", v: "50,000円〜" },
  { k: "相続税の申告", v: "遺産総額の0.8%〜" },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <span className={s.yes}>●</span>;
  if (v === false) return <span className={s.no}>—</span>;
  return <span>{v}</span>;
}

export default function Pricing() {
  return (
    <>
      <PageHead
        path="pricing"
        tag="// PRICING"
        title="料金は、事前にすべてお見せします。"
        lead="顧問料は会社の規模と、お任せいただく業務の量で決まります。下のシミュレーターで、おおよその金額をその場で確かめられます。"
      />

      <section className={s.section}>
        <SecHead tag="01 / SIMULATOR">
          顧問料を<span className={s.grad}>試算</span>する
        </SecHead>
        <Reveal variant="fade">
          <Estimator />
        </Reveal>
      </section>

      <section className={s.section}>
        <SecHead tag="02 / PLANS">プランの比較</SecHead>
        <Reveal variant="up">
          <div className={s.tableWrap}>
            <table className={s.compare}>
              <thead>
                <tr>
                  <th scope="col">項目</th>
                  {prices.map((p, i) => (
                    <th key={p.plan} scope="col" className={i === 1 ? s.colHot : ""}>
                      <span className={s.cardNo}>PLAN_{String.fromCharCode(65 + i)}</span>
                      <b>{p.plan}</b>
                      <em>{p.price}</em>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((f) => (
                  <tr key={f.k}>
                    <th scope="row">{f.k}</th>
                    {f.v.map((v, i) => (
                      <td key={i} className={i === 1 ? s.colHot : ""}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className={s.section}>
        <SecHead tag="03 / SPOT">スポットのご依頼</SecHead>
        <div className={s.spotGrid}>
          {spot.map((v, i) => (
            <Reveal key={v.k} variant="up" delay={(i % 3) * 100}>
              <div className={`${s.card} ${s.spotCard}`} data-spot>
                <span className={s.cardNo}>{`SPOT_${String(i + 1).padStart(2, "0")}`}</span>
                <h3>{v.k}</h3>
                <p className={s.priceVal}>{v.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className={s.small}>※金額はすべてデモ用の例示です（税別）。追加の費用が発生する場合は、必ず事前にご説明します。</p>
        <p className={s.moreRow}>
          <Link href="/hp/accounting/e/faq/" className={s.moreLink}>料金についてのよくあるご質問</Link>
        </p>
      </section>
    </>
  );
}
