"use client";

import { useState } from "react";
import s from "./e.module.css";
import Illust from "../../_shared/Illust";

type Work = { title: string; cat: string; year: string; img: string; place: string; term: string; note: string };

// 施工実績の絞り込み。カテゴリを押すと、カードが入れ替わりながら並び直す
export default function WorksFilter({ works }: { works: Work[] }) {
  const cats = ["すべて", ...Array.from(new Set(works.map((w) => w.cat)))];
  const [cat, setCat] = useState("すべて");
  const list = cat === "すべて" ? works : works.filter((w) => w.cat === cat);

  return (
    <>
      <div className={s.filter} role="tablist" aria-label="カテゴリで絞り込む">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={c === cat}
            className={c === cat ? s.filterOn : undefined}
            onClick={() => setCat(c)}
          >
            {c}
            <small>{c === "すべて" ? works.length : works.filter((w) => w.cat === c).length}</small>
          </button>
        ))}
      </div>
      <div className={s.workGrid} key={cat}>
        {list.map((w, i) => (
          <article key={w.title} className={s.workCard} style={{ animationDelay: `${i * 0.08}s` }} data-cursor>
            <div className={s.workCardImg}>
              <Illust src={`construction/${w.img}`} alt={`${w.title}（仮のイラスト）`} className={s.workCardPhoto} />
              <span className={s.workCardCat}>{w.cat}</span>
            </div>
            <div className={s.workCardBody}>
              <p className={s.workCardYear}>{w.year}</p>
              <h3>{w.title}</h3>
              <dl>
                <div><dt>場所</dt><dd>{w.place}</dd></div>
                <div><dt>工期</dt><dd>{w.term}</dd></div>
              </dl>
              <p className={s.workCardNote}>{w.note}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
