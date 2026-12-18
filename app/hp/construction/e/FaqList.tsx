"use client";

import { useState } from "react";
import s from "./e.module.css";

type Faq = { cat: string; q: string; a: string };

// よくある質問：カテゴリで切り替え、質問を押すと答えがなめらかに開く
export default function FaqList({ items }: { items: Faq[] }) {
  const cats = Array.from(new Set(items.map((f) => f.cat)));
  const [cat, setCat] = useState(cats[0]);
  const [open, setOpen] = useState<string | null>(items[0]?.q ?? null);
  const list = items.filter((f) => f.cat === cat);

  return (
    <>
      <div className={s.filter} role="tablist" aria-label="質問のカテゴリ">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={c === cat}
            className={c === cat ? s.filterOn : undefined}
            onClick={() => {
              setCat(c);
              setOpen(items.find((f) => f.cat === c)?.q ?? null);
            }}
          >
            {c}
            <small>{items.filter((f) => f.cat === c).length}</small>
          </button>
        ))}
      </div>
      <div className={s.faq} key={cat}>
        {list.map((f, i) => {
          const isOpen = open === f.q;
          const id = `faq-${cat}-${i}`;
          return (
            <div key={f.q} className={`${s.faqItem} ${isOpen ? s.faqOpen : ""}`} style={{ animationDelay: `${i * 0.07}s` }}>
              <button type="button" className={s.faqQ} aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : f.q)} data-cursor>
                <span className={s.faqMark}>Q{String(i + 1).padStart(2, "0")}</span>
                <span className={s.faqText}>{f.q}</span>
                <span className={s.faqIcon} aria-hidden="true" />
              </button>
              <div id={id} className={s.faqA} role="region">
                <div>
                  <p>
                    <b aria-hidden="true">A.</b>
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
