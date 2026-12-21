import Link from "next/link";
import { industryById, tierOf, type IndustryId } from "./catalog";

// 全デザイン案の最上部に出す、デモである旨と案の切り替え
export default function DemoBar({ industry, current }: { industry: IndustryId; current?: string }) {
  const ind = industryById(industry);
  const cur = ind.designs.find((d) => d.id === current);
  return (
    <div
      style={{
        background: "#1f1b19", color: "#fff", fontSize: "0.78rem", padding: "6px 12px",
        display: "flex", gap: 12, justifyContent: "center", alignItems: "center", flexWrap: "wrap",
        position: "relative", zIndex: 50, fontFamily: "system-ui, sans-serif", lineHeight: 1.6,
      }}
    >
      <span>
        営業デモ用の架空の{ind.label}サイト（画像は仮のイラスト）
        {cur && (
          <strong style={{ marginLeft: 8, color: "#ffd27a" }}>
            {cur.id.toUpperCase()}案：{tierOf(cur).name} {tierOf(cur).price}（税別目安）
          </strong>
        )}
      </span>
      <span style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/hp/" style={{ color: "#bbb" }}>デモ一覧</Link>
        {ind.designs.map((d) => (
          <Link
            key={d.id}
            href={`/hp/${industry}/${d.id}/`}
            title={`${d.name}（${tierOf(d).name} ${tierOf(d).price}）`}
            style={{
              color: d.id === current ? "#111" : "#fff", background: d.id === current ? "#fff" : "transparent",
              border: "1px solid #555", borderRadius: 999, padding: "0 8px", textDecoration: "none",
            }}
          >
            {d.id.toUpperCase()}
          </Link>
        ))}
      </span>
    </div>
  );
}
