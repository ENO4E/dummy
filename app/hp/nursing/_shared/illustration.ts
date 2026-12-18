// 写真の説明文から、仮のイラスト(public/images/nursing/*.svg)を選ぶ。
// イラストは scripts/gen-nursing-illustrations.py で生成したもの。実際の写真が用意できたら差し替える
const rules: [RegExp, string][] = [
  [/Aさん/, "portrait1"],
  [/Bさん/, "portrait2"],
  [/Cさん/, "portrait3"],
  [/自転車/, "bicycle"],
  [/夕暮れ|後ろ姿|退勤|歩く|同行/, "evening"],
  [/お子さん|子ども|赤ちゃん/, "child"],
  [/カバン|準備/, "bag"],
  [/タブレット|記録|③/, "tablet"],
  [/家族|笑い合う/, "family"],
  [/休憩|お昼|談笑/, "lounge"],
  [/リハビリ|リビング/, "rehab"],
  [/ミーティング|出勤|情報共有/, "meeting"],
  [/集合|ピース|スタッフ|笑顔|なかま|働く/, "team"],
];

// cool: 寒色系の案(B・E)用。public/images/nursing-cool/ の色違いを使う
export function illustrationFor(label: string, cool = false): string {
  const hit = rules.find(([re]) => re.test(label));
  return `/images/${cool ? "nursing-cool" : "nursing"}/${hit ? hit[1] : "visit"}.svg`;
}
