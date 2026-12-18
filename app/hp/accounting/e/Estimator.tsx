"use client";

import { useState } from "react";
import s from "./e.module.css";

// 顧問料のかんたん試算（デモ用の計算式。実際の料金表ではない）
const sales = [
  { label: "〜1,000万円", add: 0 },
  { label: "〜3,000万円", add: 5000 },
  { label: "〜1億円", add: 15000 },
  { label: "1億円〜", add: 30000 },
];

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

export default function Estimator() {
  const [corp, setCorp] = useState(true);
  const [sale, setSale] = useState(1);
  const [journals, setJournals] = useState(200);
  const [staff, setStaff] = useState(5);
  const [visit, setVisit] = useState(false);

  const baseFee = corp ? 30000 : 15000;
  const journalFee = Math.max(0, Math.ceil((journals - 100) / 100)) * 3000;
  const payroll = staff > 0 ? 3000 + staff * 800 : 0;
  const visitFee = visit ? 15000 : 0;
  const monthly = baseFee + sales[sale].add + journalFee + payroll + visitFee;
  const annual = monthly * 12 + (corp ? 150000 : 80000);
  const rows = [
    { k: "基本顧問料", v: baseFee },
    { k: "売上規模の加算", v: sales[sale].add },
    { k: "仕訳数の加算", v: journalFee },
    { k: "給与計算", v: payroll },
    { k: "月次訪問", v: visitFee },
  ];
  const max = Math.max(...rows.map((r) => r.v), 1);

  return (
    <div className={s.est}>
      <div className={s.estForm}>
        <div className={s.estField}>
          <span className={s.estLabel}>ご契約の形態</span>
          <div className={s.seg}>
            <button type="button" className={corp ? s.segOn : ""} onClick={() => setCorp(true)}>
              法人
            </button>
            <button type="button" className={!corp ? s.segOn : ""} onClick={() => setCorp(false)}>
              個人事業主
            </button>
          </div>
        </div>
        <div className={s.estField}>
          <span className={s.estLabel}>年間の売上高</span>
          <div className={s.seg}>
            {sales.map((v, i) => (
              <button key={v.label} type="button" className={sale === i ? s.segOn : ""} onClick={() => setSale(i)}>
                {v.label}
              </button>
            ))}
          </div>
        </div>
        <label className={s.estField}>
          <span className={s.estLabel}>
            月の仕訳数 <b>{journals}件</b>
          </span>
          <input type="range" min={50} max={1000} step={50} value={journals} onChange={(e) => setJournals(Number(e.target.value))} className={s.range} />
        </label>
        <label className={s.estField}>
          <span className={s.estLabel}>
            給与計算の人数 <b>{staff}名</b>
          </span>
          <input type="range" min={0} max={50} step={1} value={staff} onChange={(e) => setStaff(Number(e.target.value))} className={s.range} />
        </label>
        <label className={s.toggle}>
          <input type="checkbox" checked={visit} onChange={(e) => setVisit(e.target.checked)} />
          <span className={s.toggleUi} aria-hidden="true" />
          月1回の訪問・経営会議への同席
        </label>
      </div>

      <div className={s.estOut} data-spot>
        <p className={s.cardNo}>ESTIMATE.json</p>
        <p className={s.estTotal}>
          <small>月額の目安</small>
          <strong key={monthly} className={s.flash}>
            {yen(monthly)}
          </strong>
          <span>〜（税別）</span>
        </p>
        <ul className={s.estRows}>
          {rows.map((r) => (
            <li key={r.k}>
              <span>{r.k}</span>
              <span className={s.estBar}>
                <i style={{ width: `${(r.v / max) * 100}%` }} />
              </span>
              <b>{yen(r.v)}</b>
            </li>
          ))}
        </ul>
        <p className={s.estAnnual}>
          決算申告料を含む年額の目安 <b>{yen(annual)}</b>
        </p>
        <p className={s.small}>※デモ用の試算です。実際の金額は面談のうえ、書面でお見積りします。</p>
      </div>
    </div>
  );
}
