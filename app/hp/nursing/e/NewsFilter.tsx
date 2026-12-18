"use client";

import { useState } from "react";
import s from "./e.module.css";
import u from "./sub.module.css";

export type NewsItem = { date: string; label: string; title: string; text: string };

// お知らせの絞り込み。タブの下を青い線がすべって移動し、行は切り替えのたびに下から順に現れる
export default function NewsFilter({ items, tabs }: { items: NewsItem[]; tabs: string[] }) {
  const [tab, setTab] = useState(0);
  const all = ["すべて", ...tabs];
  const shown = tab === 0 ? items : items.filter((n) => n.label === all[tab]);

  return (
    <div>
      <div className={u.tabs} role="tablist" style={{ ["--tab-count" as string]: all.length, ["--tab-i" as string]: tab }}>
        {all.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={`${u.tab} ${tab === i ? u.tabOn : ""}`}
            onClick={() => setTab(i)}
          >
            <span className={`${s.mono} ${u.lab}`}>{String(i).padStart(2, "0")}</span>
            {t}
            <small>{i === 0 ? items.length : items.filter((n) => n.label === t).length}</small>
          </button>
        ))}
        <span className={u.tabBar} aria-hidden="true" />
      </div>
      <ul className={u.newsAll} key={tab}>
        {shown.map((n, i) => (
          <li key={n.title} className={u.newsItem} style={{ animationDelay: `${i * 60}ms` }}>
            <time className={`${s.mono} ${u.lab}`}>{n.date}</time>
            <span className={u.newsLabel}>{n.label}</span>
            <span className={u.newsTitle}>
              <b>{n.title}</b>
              <small>{n.text}</small>
            </span>
            <span className={u.newsArrow} aria-hidden="true">→</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
