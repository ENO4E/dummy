// /hp/ のデモ一覧。業種ごとに5案(A〜E)。すべて営業デモ用の架空のサイト
export type IndustryId = "accounting" | "nursing" | "construction";

export type DesignId = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j";
export type TierId = "a" | "b" | "c" | "d" | "e";

// tier を省くと id と同じ価格帯（A〜E）。F〜J は tier で A〜E のどれかに対応させる
export type Design = { id: DesignId; name: string; text: string; color: string; tier?: TierId };

export type Industry = {
  id: IndustryId;
  label: string;
  en: string;
  text: string;
  extra?: { href: string; label: string };
  designs: Design[];
};

export const industries: Industry[] = [
  {
    id: "accounting",
    label: "会計事務所",
    en: "Accounting Office",
    text: "税務顧問・決算申告・会社設立・相続まで。信頼感と相談しやすさを伝える会計事務所のサイト。",
    designs: [
      { id: "a", name: "Clean Green", text: "白と緑の爽やかな定番デザイン", color: "#1f7a6b" },
      { id: "b", name: "Navy Prestige", text: "紺と金・明朝体の格調高いデザイン", color: "#1c2b4a" },
      { id: "c", name: "Startup Gradient", text: "グラデーションとガラス風カード。創業支援向け", color: "#6d4dff" },
      { id: "d", name: "Wa Modern", text: "和紙と墨の和モダン。相続・事業承継向け", color: "#7a2e1f" },
      { id: "e", name: "Data Dark", text: "黒地にグラフが動く、数字に強い印象", color: "#0f172a" },
    ],
  },
  {
    id: "nursing",
    label: "訪問看護",
    en: "Home Nursing",
    text: "看護師がご自宅に伺う訪問看護ステーションのサイト。10案（暖色系6案と、若い世代向けのクール系4案）。F〜J案は写実寄りの人物イラスト入り。",
    extra: { href: "/hp/nursing/recruit/", label: "採用ページ" },
    designs: [
      { id: "a", name: "Editorial", text: "暖色系。明朝体の落ち着いたエディトリアル", color: "#8a6f4e" },
      { id: "b", name: "Bento Cool", text: "クール系・若者向け。タイル状のポップなUI", color: "#3b6cff" },
      { id: "c", name: "Cinematic", text: "暖色系。全画面のイラストと夕暮れの色", color: "#5a2a17" },
      { id: "d", name: "Organic", text: "暖色系。やわらかい曲線と丸文字", color: "#e0a400" },
      { id: "e", name: "Swiss Cool", text: "クール系・若者向け。巨大な文字とグリッド", color: "#0ea5e9" },
      { id: "f", name: "Nordic Natural", text: "暖色系。北欧風のベージュとセージグリーン", color: "#6f8f6a", tier: "a" },
      { id: "g", name: "Pastel Gradient", text: "クール系・若者向け。淡い青紫のグラデーション", color: "#7c8cff", tier: "b" },
      { id: "h", name: "Watercolor", text: "暖色系。水彩のにじみと手書き風の文字", color: "#d9825b", tier: "c" },
      { id: "i", name: "Photo Magazine", text: "暖色系。人物を大きく見せる雑誌風", color: "#a0522d", tier: "d" },
      { id: "j", name: "Aurora Glass", text: "クール系・若者向け。夜空のオーロラとガラス", color: "#14b8a6", tier: "e" },
    ],
  },
  {
    id: "construction",
    label: "建設工事",
    en: "Construction",
    text: "建築・土木・リフォームを手がける建設会社のサイト。全案クール系で、施工実績と現場の力強さを伝える。",
    designs: [
      { id: "a", name: "Steel Industrial", text: "黒×シアンの重厚なコーポレートサイト", color: "#0891b2" },
      { id: "b", name: "Architect", text: "白とスレートの細い線、建築事務所風", color: "#475569" },
      { id: "c", name: "Stone & Forest", text: "石と森の青緑、やさしい工務店", color: "#2f7d73" },
      { id: "d", name: "Civil Blue", text: "信頼の青と数字。土木・公共工事向け", color: "#1d4ed8" },
      { id: "e", name: "Night Kinetic", text: "黒地にネオンのバイオレット、動く大きな文字", color: "#7c5cff" },
    ],
  },
];

export const industryById = (id: IndustryId) => industries.find((i) => i.id === id)!;

// 価格帯。A〜E の順に安い→高い。各案のクオリティ(動き・ページ数)もこれに合わせてある。金額は税別の目安
export const tiers = {
  a: { name: "スタンダード", price: "約50万円〜", note: "スクロール演出＋下層2ページ" },
  b: { name: "アドバンス", price: "約65万円〜", note: "スクロール演出＋下層3ページ" },
  c: { name: "ハイ", price: "約80万円〜", note: "凝った演出＋下層3ページ" },
  d: { name: "プレミアム", price: "約100万円〜", note: "リッチな演出＋下層4ページ" },
  e: { name: "フラッグシップ", price: "約130万円〜", note: "フル演出＋下層5ページ以上" },
} as const;

export const tierOf = (d: Design) => tiers[d.tier ?? (d.id as TierId)];
