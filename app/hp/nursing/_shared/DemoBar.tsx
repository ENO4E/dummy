import Bar from "../../_shared/DemoBar";
import type { DesignId } from "../../_shared/catalog";

// 訪問看護の案で使う切り替えバー(共通の DemoBar を訪問看護で固定)
export default function DemoBar({ current }: { current?: DesignId }) {
  return <Bar industry="nursing" current={current} />;
}
