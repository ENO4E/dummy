import Bar from "../../_shared/DemoBar";

// 訪問看護の案で使う切り替えバー(共通の DemoBar を訪問看護で固定)
export default function DemoBar({ current }: { current?: "a" | "b" | "c" | "d" | "e" }) {
  return <Bar industry="nursing" current={current} />;
}
