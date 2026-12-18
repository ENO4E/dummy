// E案のナビ（下層ページ）
export const base = "/hp/construction/e/";

export type NavKey = "top" | "services" | "works" | "technology" | "company" | "recruit" | "faq";

export const navItems: { key: NavKey; href: string; en: string; ja: string }[] = [
  { key: "top", href: base, en: "HOME", ja: "トップ" },
  { key: "services", href: `${base}services/`, en: "SERVICE", ja: "事業内容" },
  { key: "works", href: `${base}works/`, en: "WORKS", ja: "施工実績" },
  { key: "technology", href: `${base}technology/`, en: "TECHNOLOGY", ja: "技術・DX" },
  { key: "company", href: `${base}company/`, en: "COMPANY", ja: "会社概要" },
  { key: "recruit", href: `${base}recruit/`, en: "RECRUIT", ja: "採用情報" },
  { key: "faq", href: `${base}faq/`, en: "FAQ", ja: "よくある質問" },
];
