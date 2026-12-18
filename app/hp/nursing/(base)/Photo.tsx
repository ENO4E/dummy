import DummyPhoto from "../_shared/DummyPhoto";

// F案の写真の枠。共通の DummyPhoto(仮のイラスト)を使う
export default function Photo({
  label,
  tone = "apricot",
  className = "",
}: {
  label: string;
  tone?: "apricot" | "peach" | "rose" | "sand";
  className?: string;
}) {
  return <DummyPhoto label={label} tone={tone} className={className} />;
}
