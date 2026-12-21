"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./calendar.module.css";
import {
  company,
  contacts,
  demoJobsFor,
  offices,
  operators,
  stages,
  ymd,
  type Job,
  type Office,
  type Stage,
} from "./data";

const WEEK = ["月", "火", "水", "木", "金", "土", "日"];
const STORE_KEY = "dummy-calendar-v1";

type Saved = { added: Job[]; edits: Record<string, Job | null> };
type View = "week" | "month";

const stageClass: Record<Stage, string> = {
  内示: styles.sNaiji,
  承認済: styles.sShonin,
  施工完了: styles.sKanryo,
  取り消し: styles.sCancel,
};

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

// 週は月曜はじまり（参考にした予定表と同じ）
function mondayOf(d: Date) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return addDays(x, -((x.getDay() + 6) % 7));
}

const md = (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日`;

function load(): Saved {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as Saved;
  } catch {
    // 保存できない環境では、その場かぎりで動かす
  }
  return { added: [], edits: {} };
}

function save(s: Saved) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    // 同上
  }
}

const blankJob = (date: string): Job => ({
  id: `new-${Date.now()}`,
  date,
  ticket: 0,
  certified: false,
  stage: "内示",
  customer: "",
  pole: "",
  start: "09:00",
  end: "10:00",
  operator: "",
  office: "南営業所",
});

export default function Calendar() {
  const [today, setToday] = useState<Date | null>(null);
  const [cursor, setCursor] = useState<Date | null>(null);
  const [view, setView] = useState<View>("week");
  const [office, setOffice] = useState<"" | Office>("");
  const [operator, setOperator] = useState("");
  const [keyword, setKeyword] = useState("");
  const [saved, setSaved] = useState<Saved>({ added: [], edits: {} });
  const [editing, setEditing] = useState<{ job: Job; isNew: boolean } | null>(null);

  // 日付は表示する端末の今日にあわせる（静的書き出しのためブラウザ側で決める）
  useEffect(() => {
    const now = new Date();
    setToday(now);
    setCursor(now);
    setSaved(load());
  }, []);

  const todayStr = today ? ymd(today) : "";

  const jobsFor = useMemo(() => {
    const kw = keyword.trim();
    return (date: string): Job[] => {
      const apply = (j: Job) => (j.id in saved.edits ? saved.edits[j.id] : j);
      const demo = demoJobsFor(date, todayStr);
      const demoIds = new Set(demo.map((j) => j.id));
      // 追加した予定と、日付を変えた予定（別の日のデモ予定を含む）
      const others = new Map<string, Job>();
      for (const a of saved.added) {
        const v = apply(a);
        if (v) others.set(a.id, v);
      }
      for (const [id, v] of Object.entries(saved.edits)) {
        if (v && !demoIds.has(id)) others.set(id, v);
      }
      return [...demo.map(apply), ...others.values()]
        .filter((j): j is Job => j !== null && j.date === date)
        .filter((j) => !office || j.office === office)
        .filter((j) => !operator || (operator === "未割当" ? !j.operator : j.operator === operator))
        .filter((j) => !kw || `${j.customer}${j.pole}${j.ticket}`.includes(kw))
        .sort((a, b) => a.start.localeCompare(b.start));
    };
  }, [saved, office, operator, keyword, todayStr]);

  if (!today || !cursor) {
    return <div className={styles.loading}>読み込み中…</div>;
  }

  const monday = mondayOf(cursor);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(monday, i));

  const monthFirst = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const gridStart = mondayOf(monthFirst);
  const monthDays = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));

  const rangeDays = view === "week" ? weekDays : monthDays.filter((d) => d.getMonth() === cursor.getMonth());
  const rangeJobs = rangeDays.flatMap((d) => jobsFor(ymd(d)));
  const counts = stages.map((s) => ({ s, n: rangeJobs.filter((j) => j.stage === s).length }));
  const unassigned = rangeJobs.filter((j) => !j.operator && j.stage !== "取り消し" && j.stage !== "施工完了").length;

  const move = (n: number) =>
    setCursor(view === "week" ? addDays(cursor, n * 7) : new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));

  const persist = (next: Saved) => {
    setSaved(next);
    save(next);
  };

  const submit = (job: Job, isNew: boolean) => {
    if (isNew) persist({ ...saved, added: [...saved.added, job] });
    else persist({ ...saved, edits: { ...saved.edits, [job.id]: job } });
    setEditing(null);
  };

  const remove = (job: Job) => {
    persist({ ...saved, edits: { ...saved.edits, [job.id]: null } });
    setEditing(null);
  };

  const title =
    view === "week"
      ? `${md(weekDays[0])}〜${md(weekDays[6])}`
      : `${cursor.getFullYear()}年${cursor.getMonth() + 1}月`;

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <p className={styles.org}>
            {company.name}　{company.dept}
          </p>
          <h1 className={styles.h1}>工事予定カレンダー</h1>
        </div>
        <div className={styles.headActions}>
          <button type="button" className={styles.ghost} onClick={() => window.print()}>
            印刷
          </button>
          <button type="button" className={styles.primary} onClick={() => setEditing({ job: blankJob(ymd(cursor)), isNew: true })}>
            ＋ 予定を追加
          </button>
        </div>
      </header>

      <section className={styles.toolbar}>
        <div className={styles.nav}>
          <button type="button" onClick={() => move(-1)} aria-label="前へ">
            ‹
          </button>
          <button type="button" onClick={() => setCursor(today)}>
            今日
          </button>
          <button type="button" onClick={() => move(1)} aria-label="次へ">
            ›
          </button>
          <strong className={styles.range}>{title}</strong>
        </div>

        <div className={styles.seg} role="tablist" aria-label="表示の切り替え">
          {(["week", "month"] as const).map((v) => (
            <button key={v} type="button" role="tab" aria-selected={view === v} className={view === v ? styles.on : undefined} onClick={() => setView(v)}>
              {v === "week" ? "週" : "月"}
            </button>
          ))}
        </div>

        <div className={styles.filters}>
          <select value={office} onChange={(e) => setOffice(e.target.value as "" | Office)} aria-label="営業所">
            <option value="">営業所：すべて</option>
            {offices.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <select value={operator} onChange={(e) => setOperator(e.target.value)} aria-label="操作者">
            <option value="">操作者：すべて</option>
            {operators.map((o) => (
              <option key={o}>{o}</option>
            ))}
            <option value="未割当">未割当</option>
          </select>
          <input type="search" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="お客様名・電柱番号・工事票No." aria-label="キーワード" />
        </div>
      </section>

      <section className={styles.summary}>
        {counts.map(({ s, n }) => (
          <div key={s} className={`${styles.sumItem} ${stageClass[s]}`}>
            <span>{s}</span>
            <strong>{n}</strong>
          </div>
        ))}
        <div className={`${styles.sumItem} ${unassigned ? styles.alert : ""}`}>
          <span>操作者 未割当</span>
          <strong>{unassigned}</strong>
        </div>
      </section>

      {view === "week" ? (
        <section className={styles.week}>
          {weekDays.map((d, i) => {
            const key = ymd(d);
            const jobs = jobsFor(key);
            return (
              <div key={key} className={`${styles.dayRow} ${key === todayStr ? styles.today : ""}`}>
                <div className={`${styles.dayHead} ${i === 5 ? styles.sat : i === 6 ? styles.sun : ""}`}>
                  <strong>{d.getDate()}</strong>
                  <span>{WEEK[i]}曜日</span>
                  {key === todayStr && <em>今日</em>}
                </div>
                <div className={styles.jobs}>
                  {jobs.length === 0 && <p className={styles.none}>予定なし</p>}
                  {jobs.map((j) => (
                    <button key={j.id} type="button" className={`${styles.job} ${stageClass[j.stage]}`} onClick={() => setEditing({ job: j, isNew: false })}>
                      <span className={styles.ticket}>
                        No.{j.ticket || "—"}
                        <b className={j.certified ? styles.ok : styles.ng}>{j.certified ? "認証済" : "未認証"}</b>
                      </span>
                      <span className={styles.customer}>{j.customer || "（お客様名 未入力）"}</span>
                      <span className={styles.row}>
                        <i>電柱</i>
                        {j.pole || "—"}
                      </span>
                      <span className={styles.row}>
                        <i>時間</i>
                        {j.start}〜{j.end}
                      </span>
                      <span className={`${styles.row} ${j.operator ? "" : styles.warn}`}>
                        <i>操作</i>
                        {j.operator || "未割当"}
                      </span>
                      <span className={styles.stageTag}>{j.stage}</span>
                    </button>
                  ))}
                  <button type="button" className={styles.addSlot} onClick={() => setEditing({ job: blankJob(key), isNew: true })} aria-label={`${md(d)}に予定を追加`}>
                    ＋
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      ) : (
        <section className={styles.month}>
          {WEEK.map((w, i) => (
            <div key={w} className={`${styles.mHead} ${i === 5 ? styles.sat : i === 6 ? styles.sun : ""}`}>
              {w}
            </div>
          ))}
          {monthDays.map((d, i) => {
            const key = ymd(d);
            const jobs = jobsFor(key);
            const out = d.getMonth() !== cursor.getMonth();
            return (
              <button
                key={key}
                type="button"
                className={`${styles.mCell} ${out ? styles.out : ""} ${key === todayStr ? styles.today : ""}`}
                onClick={() => {
                  setCursor(d);
                  setView("week");
                }}
              >
                <span className={`${styles.mDate} ${i % 7 === 5 ? styles.sat : i % 7 === 6 ? styles.sun : ""}`}>{d.getDate()}</span>
                {jobs.slice(0, 3).map((j) => (
                  <span key={j.id} className={`${styles.chip} ${stageClass[j.stage]}`}>
                    {j.start} {j.customer}
                  </span>
                ))}
                {jobs.length > 3 && <span className={styles.more}>ほか{jobs.length - 3}件</span>}
              </button>
            );
          })}
        </section>
      )}

      <section className={styles.bottom}>
        <div className={styles.legend}>
          <h2>色の見方</h2>
          {stages.map((s) => (
            <span key={s} className={`${styles.legendItem} ${stageClass[s]}`}>
              {s}
            </span>
          ))}
          <p>予定をクリックすると、内容の確認・変更ができます。変更はこの端末のブラウザにだけ保存されます（デモ）。</p>
        </div>
        <div className={styles.contacts}>
          <h2>緊急連絡先</h2>
          <ul>
            {contacts.map((c) => (
              <li key={c.role}>
                <span>{c.role}</span>
                <b>{c.name}</b>
                <a href={`tel:${c.tel}`}>{c.tel}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {editing && (
        <Editor
          key={editing.job.id}
          job={editing.job}
          isNew={editing.isNew}
          onClose={() => setEditing(null)}
          onSubmit={submit}
          onRemove={remove}
        />
      )}
    </div>
  );
}

function Editor({
  job,
  isNew,
  onClose,
  onSubmit,
  onRemove,
}: {
  job: Job;
  isNew: boolean;
  onClose: () => void;
  onSubmit: (j: Job, isNew: boolean) => void;
  onRemove: (j: Job) => void;
}) {
  const [f, setF] = useState<Job>(job);
  const set = <K extends keyof Job>(k: K, v: Job[K]) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <form
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={isNew ? "予定を追加" : "予定の詳細"}
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(f, isNew);
        }}
      >
        <h2>{isNew ? "予定を追加" : "予定の詳細"}</h2>
        <div className={styles.grid2}>
          <label>
            日付
            <input type="date" required value={f.date} onChange={(e) => set("date", e.target.value)} />
          </label>
          <label>
            工事票No.
            <input type="number" min={0} value={f.ticket || ""} onChange={(e) => set("ticket", Number(e.target.value))} />
          </label>
          <label className={styles.full}>
            お客様名
            <input required value={f.customer} onChange={(e) => set("customer", e.target.value)} />
          </label>
          <label>
            電柱番号
            <input value={f.pole} onChange={(e) => set("pole", e.target.value)} />
          </label>
          <label>
            営業所
            <select value={f.office} onChange={(e) => set("office", e.target.value as Office)}>
              {offices.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            開始
            <input type="time" value={f.start} onChange={(e) => set("start", e.target.value)} />
          </label>
          <label>
            終了
            <input type="time" value={f.end} onChange={(e) => set("end", e.target.value)} />
          </label>
          <label>
            操作者
            <select value={f.operator} onChange={(e) => set("operator", e.target.value)}>
              <option value="">未割当</option>
              {operators.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            段階
            <select value={f.stage} onChange={(e) => set("stage", e.target.value as Stage)}>
              {stages.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className={styles.check}>
            <input type="checkbox" checked={f.certified} onChange={(e) => set("certified", e.target.checked)} />
            認証済
          </label>
          <label className={styles.full}>
            メモ
            <textarea rows={2} value={f.note ?? ""} onChange={(e) => set("note", e.target.value)} />
          </label>
        </div>
        <div className={styles.modalFoot}>
          {!isNew && (
            <button type="button" className={styles.danger} onClick={() => onRemove(job)}>
              削除
            </button>
          )}
          <span />
          <button type="button" className={styles.ghost} onClick={onClose}>
            閉じる
          </button>
          <button type="submit" className={styles.primary}>
            {isNew ? "追加" : "保存"}
          </button>
        </div>
      </form>
    </div>
  );
}
