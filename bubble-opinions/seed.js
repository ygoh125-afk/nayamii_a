// Run: node seed.js
// Writes sample entries to a JSON file that the page can load on first visit.

const entries = [
  // A タイプ：働き方・キャリア
  { keyword: "リモートワーク",       category: "A" },
  { keyword: "テレワーク",           category: "A" },
  { keyword: "在宅勤務",             category: "A" },
  { keyword: "ワークライフバランス", category: "A" },
  { keyword: "残業削減",             category: "A" },
  { keyword: "副業",                 category: "A" },
  { keyword: "キャリアアップ",       category: "A" },
  { keyword: "スキルアップ",         category: "A" },
  { keyword: "働き方改革",           category: "A" },
  { keyword: "フレックスタイム",     category: "A" },

  // B タイプ：環境・社会
  { keyword: "環境問題",             category: "B" },
  { keyword: "気候変動",             category: "B" },
  { keyword: "SDGs",                 category: "B" },
  { keyword: "再生可能エネルギー",   category: "B" },
  { keyword: "カーボンニュートラル", category: "B" },
  { keyword: "プラスチック削減",     category: "B" },
  { keyword: "食品ロス",             category: "B" },
  { keyword: "脱炭素",               category: "B" },
  { keyword: "環境保護",             category: "B" },
  { keyword: "ゴミ削減",             category: "B" },

  // C タイプ：テクノロジー
  { keyword: "AI活用",               category: "C" },
  { keyword: "AIツール",             category: "C" },
  { keyword: "DX推進",               category: "C" },
  { keyword: "デジタル化",           category: "C" },
  { keyword: "自動化",               category: "C" },
  { keyword: "データ分析",           category: "C" },
  { keyword: "クラウド",             category: "C" },
  { keyword: "機械学習",             category: "C" },
  { keyword: "ブロックチェーン",     category: "C" },
  { keyword: "IoT",                  category: "C" },
];

const key = 'bubble-opinions-v3';
const script = `localStorage.setItem('${key}', ${JSON.stringify(JSON.stringify(entries))});location.reload();`;
console.log('=== ブラウザのコンソールに以下を貼り付けてください ===');
console.log(script);
