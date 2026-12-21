import type { Metadata } from "next";
import Link from "next/link";
import Calendar from "./Calendar";

export const metadata: Metadata = { title: "工事予定カレンダー | デモ用開発環境" };

export default function CalendarPage() {
  return (
    <>
      <div style={{ padding: "10px 20px 0", maxWidth: 1280, margin: "0 auto", fontSize: "0.85rem" }}>
        <Link href="/" style={{ color: "var(--muted)" }}>
          ← デモ一覧へ
        </Link>
      </div>
      <Calendar />
    </>
  );
}
