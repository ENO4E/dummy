// デモ用の架空データ。実在の人物・会社・電柱番号ではない
// 参考にした様式: 週間の作業予定表（日付ごとに 工事票No.・お客様名・電柱番号・時間・操作者 を並べる）

export const company = { name: "サンプル電設株式会社", dept: "配電工事部" };

export const offices = ["南営業所", "北営業所"] as const;
export type Office = (typeof offices)[number];

export const operators = ["山田 一郎", "川口 健太", "森田 翔", "協力会社A"] as const;

// 予定の段階（表の色分けと同じ考え方）
export const stages = ["内示", "承認済", "施工完了", "取り消し"] as const;
export type Stage = (typeof stages)[number];

export type Job = {
  id: string;
  date: string; // YYYY-MM-DD
  ticket: number; // 工事票No.
  certified: boolean; // 認証済かどうか
  stage: Stage;
  customer: string;
  pole: string; // 電柱番号
  start: string; // HH:MM（空なら時間未定）
  end: string;
  operator: string; // 空なら未割当
  office: Office;
  note?: string;
};

export const contacts = [
  { role: "工事部長", name: "高橋 誠", tel: "090-0000-1001" },
  { role: "業務課長", name: "中村 進", tel: "090-0000-1002" },
  { role: "安全管理", name: "小林 優", tel: "090-0000-1003" },
  { role: "協力会社A", name: "現場責任者", tel: "090-0000-1004" },
];

const customers = [
  "株式会社サンプル物流 南倉庫",
  "デモ市立 文化センター",
  "架空マート 駅前店",
  "見本ビル管理株式会社",
  "社会福祉法人テスト会 ひかり園",
  "モック精機株式会社 第2工場",
  "ダミー不動産 レジデンス",
  "サンプル病院",
  "株式会社テストフーズ 本社",
  "デモ市上下水道局 ポンプ場",
  "見本ホームセンター 東店",
  "架空銀行 中央支店",
];

const poles = ["ミナミ", "キタハマ", "ヒガシ", "ニシヤマ", "サクラ", "アオバ", "カワラ", "ミドリ"];

// 日付ごとに同じ結果になる疑似乱数（表示のたびに予定が変わらないように）
function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function ymd(d: Date) {
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

const pad = (n: number) => `${n}`.padStart(2, "0");

// 指定日のデモ予定を作る。today より前は「施工完了」が多くなる
export function demoJobsFor(date: string, today: string): Job[] {
  const r = rng(date);
  const dow = new Date(`${date}T00:00:00`).getDay();
  const max = dow === 0 || dow === 6 ? 5 : 4;
  const count = Math.floor(r() * (max + 1));
  const jobs: Job[] = [];
  for (let i = 0; i < count; i++) {
    const h = 7 + Math.floor(r() * 14);
    const len = 1 + Math.floor(r() * 3);
    const night = r() < 0.12;
    const sh = night ? 21 + Math.floor(r() * 2) : h;
    const past = date < today;
    const roll = r();
    const stage: Stage = past
      ? roll < 0.9
        ? "施工完了"
        : "取り消し"
      : roll < 0.5
        ? "内示"
        : roll < 0.94
          ? "承認済"
          : "取り消し";
    const opRoll = r();
    jobs.push({
      id: `${date}-${i}`,
      date,
      ticket: 100 + Math.floor(r() * 1100),
      certified: stage !== "内示" || r() < 0.3,
      stage,
      customer: customers[Math.floor(r() * customers.length)],
      pole: `${poles[Math.floor(r() * poles.length)]}${1 + Math.floor(r() * 40)}${"ENSW"[Math.floor(r() * 4)]}${1 + Math.floor(r() * 9)}`,
      start: `${pad(sh)}:${r() < 0.5 ? "00" : "30"}`,
      end: `${pad(Math.min(sh + len, 23))}:${r() < 0.5 ? "00" : "30"}`,
      operator: opRoll < 0.15 ? "" : operators[Math.floor(r() * operators.length)],
      office: r() < 0.6 ? "南営業所" : "北営業所",
    });
  }
  return jobs.sort((a, b) => a.start.localeCompare(b.start));
}
