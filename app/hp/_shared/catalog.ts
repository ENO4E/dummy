// /hp/ のデモ一覧。業種ごとに5案(A〜E)。すべて営業デモ用の架空のサイト
export type IndustryId = "accounting" | "nursing" | "construction";

export type Design = { id: "a" | "b" | "c" | "d" | "e"; name: string; text: string; color: string };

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
      { id: "a", name: "Clean Green", text: "白と緑の定番レイアウト。4ページ構成", color: "#1f7a6b" },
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
    text: "看護師がご自宅に伺う訪問看護ステーションのサイト。暖色系3案と、若い世代向けのクール系2案。",
    extra: { href: "/hp/nursing/recruit/", label: "採用ページ" },
    designs: [
      { id: "a", name: "Editorial", text: "暖色系。明朝体の落ち着いた定型レイアウト", color: "#8a6f4e" },
      { id: "b", name: "Bento Cool", text: "クール系・若者向け。タイル状のポップなUI", color: "#3b6cff" },
      { id: "c", name: "Cinematic", text: "暖色系。全画面のイラストと夕暮れの色", color: "#5a2a17" },
      { id: "d", name: "Organic", text: "暖色系。やわらかい曲線と丸文字", color: "#e0a400" },
      { id: "e", name: "Swiss Cool", text: "クール系・若者向け。巨大な文字とグリッド", color: "#0ea5e9" },
    ],
  },
  {
    id: "construction",
    label: "建設工事",
    en: "Construction",
    text: "建築・土木・リフォームを手がける建設会社のサイト。全案クール系で、施工実績と現場の力強さを伝える。",
    designs: [
      { id: "a", name: "Steel Industrial", text: "黒×シアンの定型的なコーポレートサイト", color: "#0891b2" },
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
  a: { name: "エコノミー", price: "約15万円〜", note: "テンプレート型・動きなし" },
  b: { name: "ライト", price: "約25万円〜", note: "1ページ・控えめな動き" },
  c: { name: "スタンダード", price: "約40万円〜", note: "1ページ・スクロール演出" },
  d: { name: "ハイ", price: "約60万円〜", note: "リッチな演出＋下層2ページ" },
  e: { name: "プレミアム", price: "約90万円〜", note: "フル演出＋下層3〜4ページ" },
} as const;
