// デモ用の架空の建設会社のデータ。実在の会社・人物・連絡先・実績ではない
export const company = {
  name: "株式会社テラス建設",
  nameEn: "TERRACE CONSTRUCTION",
  catch: "地図に残る仕事を、まちの隣で。",
  address: "〒000-0000 東京都サンプル区デモ町7-8-9",
  tel: "03-0000-0000",
  hours: "平日 8:00〜17:30（土曜は隔週）",
  founded: "1978年",
  staff: "86名（一級建築士 9名・1級施工管理技士 21名）",
  license: "東京都知事許可（特-00）第00000号（デモ用の例示）",
};

// 事業内容。img は public/images/construction/ のイラスト名
export const services = [
  { no: "01", title: "建築工事", en: "Building", text: "事務所ビル・店舗・集合住宅・工場などの新築工事。設計から施工、引き渡し後の点検まで一貫して担当します。", img: "site" },
  { no: "02", title: "土木工事", en: "Civil", text: "道路・上下水道・造成・護岸など、地域のインフラをつくり、守る公共工事を数多く手がけています。", img: "civil" },
  { no: "03", title: "住宅・木造", en: "House", text: "注文住宅・木造の店舗。構造見学会を開き、見えなくなる部分まで確かめていただける家づくりをしています。", img: "frame" },
  { no: "04", title: "リフォーム", en: "Renovation", text: "水回り・内装・外壁塗装から耐震補強、オフィスの改修まで。住みながら・営業しながらの工事にも対応します。", img: "renovation" },
];

export const stats = [
  { value: 48, unit: "年", label: "創業からの歩み" },
  { value: 1260, unit: "件", label: "これまでの施工実績" },
  { value: 86, unit: "名", label: "社員数" },
  { value: 0, unit: "件", label: "直近3年の休業災害" },
];

// 施工実績(架空)
export const works = [
  { title: "サンプル区 複合オフィスビル新築工事", cat: "建築", year: "2026", img: "site" },
  { title: "デモ市 市道3号線 道路改良工事", cat: "土木", year: "2025", img: "civil" },
  { title: "木造2階建て 注文住宅（M様邸）", cat: "住宅", year: "2025", img: "house" },
  { title: "築40年 マンション共用部リノベーション", cat: "リフォーム", year: "2024", img: "renovation" },
  { title: "保育園 木造平屋 新築工事", cat: "建築", year: "2024", img: "frame" },
  { title: "物流倉庫 増築工事", cat: "建築", year: "2023", img: "blueprint" },
];

export const flow = [
  { step: "01", title: "ご相談・現地調査", text: "敷地や建物を拝見し、ご要望と予算をお聞きします。" },
  { step: "02", title: "プラン・お見積り", text: "図面と工程表、項目ごとの見積書をお出しします。" },
  { step: "03", title: "ご契約・着工", text: "近隣へのご挨拶を行い、安全第一で着工します。" },
  { step: "04", title: "施工・検査", text: "社内検査と第三者検査で品質を確かめます。" },
  { step: "05", title: "お引き渡し・点検", text: "引き渡し後も1年・5年・10年の定期点検を行います。" },
];

export const strengths = [
  { title: "自社施工管理", text: "1級施工管理技士が現場ごとに常駐。工程・品質・安全を自社で管理します。" },
  { title: "地域密着48年", text: "サンプル区・デモ市を中心に、何かあればすぐ駆けつけられる距離で仕事をしています。" },
  { title: "安全への投資", text: "ICT建機・ドローン測量・安全教育に毎年投資し、事故ゼロの現場を続けています。" },
];

export const news = [
  { date: "2026.12.01", label: "お知らせ", title: "年末年始の休業日のご案内" },
  { date: "2026.11.15", label: "実績", title: "サンプル区 複合オフィスビルが竣工しました" },
  { date: "2026.10.20", label: "採用", title: "2027年度 新卒・中途の施工管理職を募集しています" },
  { date: "2026.09.30", label: "地域", title: "デモ市の防災訓練に重機と人員を派遣しました" },
];
