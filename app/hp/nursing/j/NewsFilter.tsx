"use client";

import { useState } from "react";
import s from "./sub.module.css";

type Item = { date: string; tag: string; title: string; text: string };

// カテゴリのタブで絞り込むお知らせ一覧。光る下線がタブの間をすべる
export default function NewsFilter({ items, tags }: { items: Item[]; tags: string[] }) {
  const all = ["すべて", ...tags];
  const [cur, setCur] = useState(0);
  const list = cur === 0 ? items : items.filter((it) => it.tag === all[cur]);

  return (
    <div>
      <div className={s.tabs} role="tablist" style={{ ["--i" as string]: cur, ["--n" as string]: all.length }}>
        <span className={s.tabGlow} aria-hidden="true" />
        {all.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={i === cur} className={i === cur ? s.tabOn : undefined} onClick={() => setCur(i)}>
            {t}
          </button>
        ))}
      </div>
      <ul className={s.newsCards} key={cur}>
        {list.map((it, i) => (
          <li key={it.title} className={s.newsCard} style={{ animationDelay: `${i * 70}ms` }}>
            <div className={s.newsCardHead}>
              <span className={s.newsCardDate}>{it.date}</span>
              <span className={s.newsCardTag}>{it.tag}</span>
            </div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
