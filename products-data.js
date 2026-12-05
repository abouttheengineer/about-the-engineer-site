/**
 * Shared product data — used by the Products index (BusinessPage) and each
 * product's own detail page.
 */
window.PRODUCTS = [
  {
    slug: 'actimo',
    name: 'Actimo',
    jp: 'パフォーマンス管理システム',
    desc: '管理栄養士監修のもと、チャットでいつでも食事管理ができるアスリート向けサービス。食事記録・栄養アドバイス・コンディション管理をひとつにまとめ、パフォーマンス向上を食から支えます。',
    tags: ['管理栄養士監修', 'チャット食事管理', 'コンディション管理'],
    category: 'sports',
    logo: 'product-actimo-logo.jpeg',
    image: 'product-actimo-screenshot.png',
    imageFit: 'contain',
    url: 'https://actimo.net',
  },
  // Hidden for now — restore by uncommenting.
  // {
  //   slug: 'chibimon-reversi',
  //   name: 'ちびモンリバーシ',
  //   jp: 'カジュアルゲーム',
  //   desc: 'かわいいモンスターたちで遊ぶ、リバーシ（オセロ）ゲーム。',
  //   tags: ['カジュアルゲーム', 'リバーシ'],
  //   category: 'entertainment',
  // },
  {
    slug: 'chibimon-strike',
    name: 'ちびモン ストライク\u200Bイングリッシュ',
    jp: '', // empty: the title itself is the Overview heading
    desc: '「クイズRPG × オンライン英会話」で英語を学ぶゲームです。相棒のちびドラゴン「ピコ」と世界を旅し、正しい英語のブロックを敵のちびモンにぶつけてバトル。講師とのオンライン英会話では、覚えた英語を実際に話せて、冒険に使うポイントもたまります。小学生から大人まで楽しめるiOSアプリとして、現在開発中です。',
    tags: ['開発中', '英語学習', 'クイズRPG', 'オンライン英会話'],
    category: 'education',
    image: 'product-chibimon-strike.jpg',
    imageRatio: '1376 / 768',
    listImage: 'product-chibimon-strike.jpg', // shown instead of the name on the Products index
    url: 'https://abouttheengineer.github.io/chibimon-strike-web/',
  },
  {
    slug: 'miomio',
    name: 'miomio',
    jp: 'パーソナルヘルスケアアプリ',
    desc: '管理栄養士がアプリを通じて健康をサポートする、女性専用のパーソナルヘルスケアサービスです。',
    tags: ['パーソナルヘルスケア', '管理栄養士監修', '女性専用'],
    category: 'healthcare',
    logo: 'product-miomio-logo.png',
    image: 'product-miomio-screenshot.png',
    imageFit: 'contain',
    url: 'http://miomio-life.com/',
  },
];

window.PRODUCT_CATEGORIES = [
  { key: 'sports', label: 'Sports', jp: 'スポーツ領域' },
  { key: 'entertainment', label: 'Entertainment', jp: 'エンタメ領域' },
  { key: 'education', label: 'Education', jp: '教育領域' },
  { key: 'healthcare', label: 'Healthcare', jp: 'ヘルスケア領域' },
];
