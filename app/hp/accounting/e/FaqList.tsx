"use client";

import { useMemo, useState } from "react";
import s from "./e.module.css";

export type Faq = { cat: string; q: string; a: string };

// カテゴリの切り替えと、キーワードでの絞り込みができる FAQ
export default function FaqList({ items }: { items: Faq[] }) {
  const cats = useMemo(() => ["すべて", ...Array.from(new Set(items.map((v) => v.cat)))], [items]);
  const [cat, setCat] = useState("すべて");
  const [q, setQ] = useState("");
  const shown = items.filter((v) => (cat === "すべて" || v.cat === cat) && (q === "" || `${v.q}${v.a}`.includes(q)));

  return (
    <div className={s.faqBox}>
      <div className={s.faqTools}>
        <div className={s.seg}>
          {cats.map((c) => (
            <button key={c} type="button" className={cat === c ? s.segOn : ""} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <label className={s.search}>
          <span aria-hidden="true">$ grep</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="キーワードで探す" aria-label="キーワードで探す" />
        </label>
      </div>
      <p className={s.faqCount}>
        {shown.length} / {items.length} 件
      </p>
      <div className={s.faqList}>
        {shown.map((v, i) => (
          <details key={v.q} className={s.faqItem} style={{ animationDelay: `${i * 50}ms` }} data-spot>
            <summary>
              <span className={s.faqCat}>{v.cat}</span>
              <span className={s.faqQ}>{v.q}</span>
              <span className={s.faqIcon} aria-hidden="true" />
            </summary>
            <p>{v.a}</p>
          </details>
        ))}
        {shown.length === 0 && <p className={s.faqEmpty}>該当する質問が見つかりませんでした。お気軽にお問い合わせください。</p>}
      </div>
    </div>
  );
}
