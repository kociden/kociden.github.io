import type { EventItem, GameItem, HeroSlide, NewsItem, Profile, SkillGroup, Talk, WorkItem } from './types';

// ==========================================
// サイトのコンテンツ
// ・画像などのパスは public/ からの絶対パス（/assets/...）で書く
// ・本名はどこにも載せない（表示名は handle / brand のみ）
// ・このファイルはビルド時の OGP 生成（scripts/prerender.ts）からも読まれる
// ==========================================

export const PROFILE: Profile = {
  handle: 'kociden',
  school: '北海道大学 工学部 情報学科',
  bio: '高校時代にゲーム制作を始め、現在はゲーム会社の設立を準備しています。',
  award: '札幌すごいAIハッカソン 2026夏　HP賞',
  brand: 'M Lab',
  role: 'Game / XR Developer',
  location: 'Sapporo, Hokkaido',
  tagline: 'ワクワクを、実装する。',
  intro: 'Unity・XR を軸に、ゲーム、シミュレータ、VR 空間、開発自動化ツールまでを設計から実装まで一気通貫で作ります。',
  github: 'https://github.com/kociden/',
  email: 'kociden28@gmail.com',
};

export const SKILLS: SkillGroup[] = [
  { group: 'ゲーム開発', items: ['Unity', 'Godot', 'C#', 'PhysX'] },
  { group: 'XR・VR', items: ['XR Interaction Toolkit', 'VRChat SDK', 'UdonSharp'] },
  { group: '3D CAD', items: ['Autodesk Fusion'] },
  { group: 'Web開発', items: ['TypeScript', 'React', 'Next.js'] },
  { group: '自動化・映像', items: ['Python', 'Playwright', 'FFmpeg'] },
];

// 主催・運営するイベント（先頭がホームの「主催イベント」に出る）
// 新しいイベントは先頭に足す。イベントのページは public/events/<slug>/index.html に置き、page に '/events/<slug>/' を書く
// （画像などはそのフォルダの中に。終わったら作品をそのページにのせると、カードのボタンがそちらへ変わる）
export const EVENTS: EventItem[] = [
  {
    title: 'AI Gamejam Sapporo@北大',
    subtitle: '1日でゲームを作ろう。初心者歓迎・参加無料、懇親会（寿司）つき',
    role: '主催',
    org: '北海道大学ゲーム制作サークル Gamma',
    date: '2026.11.29',
    time: '9:00〜21:00',
    place: '北海道大学 オープンイノベーションハブ エンレイソウ 2F',
    capacity: 20,
    fee: '無料',
    sponsors: ['株式会社インフィニットループ', '株式会社スマイルブーム', '株式会社EQUES', '東大発起業weekend', '中島憲一郎 様（個人協賛）'],
    summary: 'コードが書けなくても、AIを使えばゲームは作れる。大作は目指さず、「これ、面白いかも」という核が遊べるところまで1日で持っていき、最後はみんなで遊びあって発表します。',
    hashtag: '#AIGamejamSapporo',
    image: '/assets/aigamejam-2026.webp',
    url: 'https://gamma.connpass.com/event/409586/',
    page: '/events/aigamejam-2026/',
    report: {
      participants: 25,
      works: 9,
      theme: 'あう',
      subtitle: 'AIを使って、1日でゲームを作るゲームジャム。企画から運営まで主催しました',
      summary: '学生も社会人も、ゲームを作るのがはじめての人も。朝10時にお題「あう」が出て、夕方5時にはAIといっしょに作ったゲームが9本できあがりました。発表と講評のあとは、みんなで遊びあう試遊会。作品はどれもブラウザで遊べます。',
      image: '/assets/aigamejam-group.webp',
      imageCaption: 'みんなでAIの「A」',
      photos: [
        { src: '/events/aigamejam-2026/img/photos/dev1.jpg', alt: 'チームでパソコンに向かって制作する参加者' },
        { src: '/events/aigamejam-2026/img/photos/dev3.jpg', alt: '制作中の会場のようす' },
        { src: '/events/aigamejam-2026/img/photos/play1.jpg', alt: '試遊会でできたゲームを遊ぶ参加者' },
        { src: '/events/aigamejam-2026/img/photos/play4.jpg', alt: '審査員がゲームを遊ぶようす' },
      ],
      news: '/news/n3/',
      games: [
        { title: 'Oh!相撲', image: '/assets/aigamejam-works/oh-sumo.jpg' },
        { title: 'Through the Floorboards', image: '/assets/aigamejam-works/floorboards.jpg' },
        { title: 'TECHNO・BLADE', image: '/assets/aigamejam-works/techno-blade.jpg' },
        { title: 'あうんの5ごびょう', image: '/assets/aigamejam-works/aun-5min.jpg' },
        { title: 'ふこうバスター', image: '/assets/aigamejam-works/fukou-buster.jpg' },
        { title: '王子と姫の島', image: '/assets/aigamejam-works/prince-princess.jpg' },
        { title: 'Gold Rush Jackpot', image: '/assets/aigamejam-works/gold-rush.jpg' },
        { title: 'Weapon meets you', image: '/assets/aigamejam-works/weapon-meets-you.jpg' },
        { title: '階級上昇ダンジョン', image: '/assets/aigamejam-works/kaikyu-josho.jpg' },
      ],
    },
  },
];

// ==========================================
// ゲーム（/games/<slug>/ に紹介ページができる）
// X・YouTube などゲームの発信先は links に書き、プロフィールの連絡先とは混ぜない
// ==========================================
export const GAMES: GameItem[] = [
  {
    slug: 'houkago-riichi',
    title: '放課後リーチ！',
    subtitle: '〜麻雀部の夏〜',
    en: 'After School Riichi!',
    status: '開発中',
    catch: 'あと一人で廃部の麻雀部で、仲間を集めて全国をめざす夏。',
    genre: '麻雀 × 学園恋愛ADV',
    release: '2027年春 発売予定',
    platform: 'Windows（Steam ほか）',
    circle: 'とーちかそふと',
    role: '個人制作。企画・プログラム・演出を担当し、絵や音は AI とチームを組んで制作中',
    story: '星見台学園に転校してきた主人公は、部員が足りず廃部寸前の麻雀部に誘われる。明るく元気な部長のミナ、理屈っぽくてクールなレナ、旧家のお嬢様のあやめ、そして監督の千景先生。春の練習から夏の地区予選、48校が集まる全国大会へ。卓の上の勝ち負けが、少しずつ気持ちを近づけていく。',
    features: [
      { t: '本格リーチ麻雀', d: '4人打ち（東風・半荘）、3人打ち、物語の中の1対1の勝負。役満・ダブル役満まで全部の役と、本格的な点数計算。' },
      { t: 'はじめてでも遊べる', d: 'チュートリアル、待ちの確認、役の本、強さ3段階の相手。キャラごとに打ち方の癖と「運」がある。' },
      { t: '恋愛アドベンチャー', d: '4月から8月末まで、カレンダーと町の地図で毎日の過ごし方を選ぶ。ヒロインごとのルートとエンディング。' },
      { t: '大会の物語', d: '先鋒から大将までの団体戦。全国大会はくじ引きからトーナメント表、表彰式まで。' },
    ],
    tags: ['Unity', 'C#'],
    hero: '/assets/riichi-hero.webp',
    card: '/assets/riichi-card.webp',
    ogp: '/assets/riichi-ogp.webp',
    shots: [
      { src: '/assets/riichi-play.webp', alt: '「放課後リーチ！」の対局画面。中央に卓、下に手牌、右にヒロインのミナ', caption: '対局の画面（開発中のもの）' },
    ],
    links: [
      { kind: 'post', label: '告知ポスト', text: '制作発表のポストを見る', href: 'https://x.com/MvKWt5XpPV36233/status/2120861099528777747' },
      { kind: 'x', label: 'X（開発アカウント）', text: '@MvKWt5XpPV36233', href: 'https://x.com/MvKWt5XpPV36233' },
      { kind: 'youtube', label: 'YouTube（開発チャンネル）', text: 'PV・開発の動画', href: 'https://www.youtube.com/channel/UCyh4WBLPylGOF3RLF5s-PWA' },
    ],
  },
];

export const GITHUB_PROJECTS = [
  {
    repo: 'sakurai-skill',
    title: 'sakurai-skill',
    description: '「桜井政博のゲーム作るには」全257本の本編字幕から、ゲーム制作の原則をまとめた非公式のAIエージェント用スキル。',
    language: 'Agent Skill',
  },
  {
    repo: 'koe',
    title: 'Koe',
    description: '右Altキーを押しながら話すと、日本語をその場で入力。音声認識はWindowsのPC内で完結します。',
    language: 'Python', license: 'MIT',
  },
  {
    repo: 'chatgpt-switcher',
    title: 'ChatGPT Switcher',
    description: 'Windows版ChatGPTで複数のアカウントを切り替えたり、別々のウィンドウで同時に使える非公式ツールです。',
    language: 'PowerShell', license: 'MIT',
  },
  {
    repo: 'magi-judge',
    title: 'MAGI Judge',
    description: 'ゲームジャムの審査ツール。作品のコードや発表資料をもとに、ChatGPT・Claude・Grokがそれぞれ審査します。',
    language: 'Python', license: 'MIT',
  },
] as const;

export const UNITYROOM = 'https://unityroom.com/users/rg91hql74ev0j8mcyzsn';
export const GAME_SITE = 'https://kociden.dev/';

// kociden.dev のゲーム一覧と同じサムネイル。先頭4本はホームにも掲載。
export const PLAYABLE: { title: string; image: string; url: string; description?: string }[] = [
  { title: 'ReNewBage', image: 'renewbage.gif', url: 'https://unityroom.com/games/renewbage', description: 'Unity・C# ／ SapporoGameCamp2026 のチーム制作。ゴミを拾って、まぜて、売りまくるリサイクル工場アクション。フルスタック開発を担当。' },
  { title: 'トゲトゲ ぬきぬき', image: 'cactus-togenuki.gif', url: 'https://unityroom.com/games/cactus-togenuki' },
  { title: '【協力・対戦】それゆけ！たまいれ', image: 'tamairedayo.gif', url: 'https://unityroom.com/games/tamairedayo' },
  { title: 'ドットでテニス', image: 'dottennis.gif', url: 'https://unityroom.com/games/dottennis' },
  { title: 'DVDのアレ', image: 'dvd.gif', url: GAME_SITE + 'dvd/' },
  { title: 'M1でいそうなコンビ', image: 'isouna-konbi.png', url: GAME_SITE + 'isouna-konbi/' },
  { title: 'ハジキ', image: 'hajiki.gif', url: 'https://unityroom.com/games/hajiki' },
  { title: '株式会社ドパガキゲームス', image: 'dopagames.gif', url: 'https://unityroom.com/games/dopagames' },
  { title: 'Doper-Duper', image: 'doper-duper.png', url: 'https://unityroom.com/games/doper-duper' },
  { title: '勉強しろ！（栄冠システム）', image: 'studyshiro.jpg', url: 'https://unityroom.com/games/studyshiro' },
  { title: 'YOU HAVE A PEN', image: 'you_have_a_pen.gif', url: 'https://unityroom.com/games/you_have_a_pen' },
  { title: '部分ツイートゲームのとげの部分', image: 'parttweet.png', url: 'https://unityroom.com/games/parttweet' },
  { title: '迷探偵コンナン', image: 'meitantei_konnan.png', url: 'https://unityroom.com/games/meitantei_konnan' },
  { title: '返信グ', image: 'henshing.png', url: 'https://unityroom.com/games/henshing' },
  { title: '船座礁RTA', image: 'boatrta.png', url: 'https://unityroom.com/games/boatrta' },
  { title: 'マリオブラジャーズ', image: 'supermariobras.gif', url: 'https://unityroom.com/games/supermariobras' },
];

export const WORKS: WorkItem[] = [
  {
    id: 'houkago-riichi',
    title: '放課後リーチ！ 〜麻雀部の夏〜',
    category: 'Game',
    year: '2027',
    image: '/assets/riichi-card.webp',
    desc: '開発中の麻雀 × 学園恋愛ADV。廃部寸前の麻雀部で全国をめざす。本格リーチ麻雀のエンジンから物語まで個人で制作中。2027年春 発売予定。',
    tech: ['Unity', 'C#'],
    page: '/games/houkago-riichi/',
    badge: '開発中',
  },
  {
    id: 'game-automation',
    title: 'ゲーム自動化',
    category: 'AI / Tool',
    year: '2026',
    image: '/assets/hp-award.webp',
    desc: '札幌すごいAIハッカソン 2026夏で制作し、企業賞「HP賞」を受賞。生成AIでゲーム制作に必要なアセットを自動生成するアプリ。企画から実装まで担当。',
    tech: ['生成AI'],
    url: 'https://hack-2026-summer.sugoiai.org/',
  },
  {
    id: 'satsueki-world',
    highlight: '札幌駅南口広場をVRChatで再現。通常版と雪ミク版のワールド実装を担当しました。',
    title: 'さつえき.world',
    category: 'VR / Metaverse',
    year: '2025',
    image: '/assets/satsueki-world.webp',
    desc: '札幌駅南口駅前広場をモデルにした VRChat ワールド。通年 ver と「雪ミク in JRタワー」の雪ミク ver で、VRChat ワールドへの実装（Unity）を担当。',
    tech: ['Unity', 'Udon#', 'VRChat SDK'],
    url: 'https://yukimiku-jrtwr.com/events/world',
  },
  {
    id: 'bhsim',
    highlight: '実機の操作パネルと連動し、土砂の動きや機体の振動まで再現する重機訓練シミュレータです。',
    title: 'Heavy Machinery Simulator',
    category: 'Simulator',
    year: '2025',
    image: '/assets/bhsim.webp',
    desc: '実機の操作パネルと連動する重機トレーニングシミュレータ。土砂の挙動や機体の振動を物理エンジンで再現。',
    tech: ['Unity', 'C#', 'PhysX'],
  },
  {
    id: 'besties-site',
    highlight: '3言語対応の企業サイトを実装し、Instagramリール向けの縦型広告動画も制作しました。',
    title: '株式会社bestIEs｜企業サイト・広告動画',
    category: 'Web / Video',
    year: '2026',
    image: '/assets/besties-site.webp',
    desc: '日本語・英語・中国語に対応した企業サイトの全ページを実装。AB Circleの製品を紹介するInstagramリール向けの縦型広告動画も制作しました。動画の動きはHTMLとCSSで作り、Playwrightで1コマずつ撮影してFFmpegで動画に仕上げました。',
    tech: ['Next.js', 'Tailwind CSS', 'Playwright', 'FFmpeg'],
    url: 'https://best-ies.com/ja/',
  },
  {
    id: 'vket',
    title: 'Vket Corporate Booth',
    category: 'VR / Metaverse',
    year: '2025',
    image: '/assets/vketsummer.webp',
    desc: 'VketSummer2025 の企業出展ブース。ブランドの世界観を VR 空間に落とし込み、ギミックを多数配置。',
    tech: ['Unity', 'Udon#', 'VRChat SDK'],
  },
  {
    id: 'xr-game',
    title: 'Immersive XR Game',
    category: 'XR Game',
    year: '2025',
    desc: 'プレイヤーの動作と連動する物理演算とパーティクルにこだわった没入型 XR アクション。',
    tech: ['Unity', 'XR Interaction Toolkit'],
  },
  {
    id: 'discord-bot',
    title: 'Enterprise Discord Bot',
    category: 'Automation',
    year: '2024',
    desc: 'ロール管理・問い合わせ自動応答・外部 API 連携を備えた大規模コミュニティ向け Bot。',
    tech: ['Python', 'Discord.js', 'Docker'],
  },
];

// ==========================================
// ニュース（/news/<id>/ に詳細ページができる）
// content は詳細本文（HTML 可）。新しいものを上に追加。
// ==========================================
export const WORK_COUNT = WORKS.length + GITHUB_PROJECTS.length + PLAYABLE.length;

// ==========================================
// トップの大きな画像。上から順に流れ、先頭が最初に出る。
// 足す・消す・並べ替えるときは、この配列だけ直せばよい。
// 画像は 16:9 に切り抜かれる。見せたい位置がずれるときは position（例 '50% 20%'）で直す。
// ==========================================
export const HERO_SLIDES: HeroSlide[] = [
  { image: '/assets/aigamejam-group.webp', href: '/news/n3/', caption: '主催　AI Gamejam Sapporo @ 北大' },
  { image: '/assets/games/renewbage.gif', href: 'https://unityroom.com/games/renewbage', caption: 'ブラウザで遊べる　ReNewBage' },
  { image: '/events/aigamejam-2026/img/photos/play1.jpg', href: '/events/aigamejam-2026/', caption: 'AI Gamejam Sapporo　できたゲームで遊ぶ試遊会' },
  { image: '/assets/games/dopagames.gif', href: 'https://unityroom.com/games/dopagames', caption: 'ブラウザで遊べる　株式会社ドパガキゲームス' },
  { image: '/assets/riichi-hero.webp', href: '/games/houkago-riichi/', caption: '開発中　放課後リーチ！ 〜麻雀部の夏〜' },
  { image: '/assets/vketsummer.webp', href: '/works/#vket', caption: 'VR制作　VketSummer2025の企業出展ブース' },
  { image: '/assets/lt-opus55.webp', href: '/lt/opus55-gamedev/', caption: '登壇　Opus 5.5でゲーム制作が段違いに変わった話', position: '50% 30%' },
];

export const VKAWAZ_URL = 'https://v-kawaz.github.io/';

export const NEWS: NewsItem[] = [
  {
    id: 'n4',
    date: '2026.12.01',
    title: '札幌ゲーム製作者コミュニティ「v-kawaz」を設立しました',
    tag: 'Info',
    content: `
      <p>2026年12月1日、札幌でゲームを作る人が集まれる場所として、v-kawazを設立しました。</p>
      <p>毎月、ゲームジャムや試遊会を開いています。遊んでみたい方も歓迎です。</p>
      <p><a href="${VKAWAZ_URL}" target="_blank" rel="noopener noreferrer">v-kawaz 公式サイトでイベントを見る ↗</a></p>
    `,
  },
  {
    id: 'n3',
    date: '2026.11.29',
    title: 'AI Gamejam Sapporo@北大を主催しました。25人が参加し、1日で9本のゲームが完成',
    tag: '主催',
    url: 'https://kociden.github.io/events/aigamejam-2026/',
    image: '/assets/aigamejam-group.webp',
    imageAlt: 'AI Gamejam Sapporo@北大 の参加者の集合写真。みんなで手でAIの「A」を作っている',
    content: `
      <p>2026年11月29日、北海道大学 オープンイノベーションハブ エンレイソウで、AIを使って1日でゲームを作るゲームジャム「<strong>AI Gamejam Sapporo@北大</strong>」を開きました。
      企画・協賛集め・会場・当日の運営まで、主催として担当しました。</p>

      <h3>数字で見る</h3>
      <ul>
        <li>参加者 <strong>25人</strong>（学生・社会人・ゲーム制作がはじめての人も）</li>
        <li>完成したゲーム <strong>9本</strong>（お題「あう」）</li>
        <li>協賛 5団体・個人、審査員 3名</li>
      </ul>

      <h3>当日のようす</h3>
      <ul class="nd-gallery">
        <li><figure><img src="/events/aigamejam-2026/img/photos/venue.jpg" alt="朝の会場" loading="lazy"><figcaption>朝の会場</figcaption></figure></li>
        <li><figure><img src="/events/aigamejam-2026/img/photos/dev1.jpg" alt="チームで制作する参加者" loading="lazy"><figcaption>10時、お題「あう」で制作スタート</figcaption></figure></li>
        <li><figure><img src="/events/aigamejam-2026/img/photos/dev2.jpg" alt="AIと一緒に制作する参加者" loading="lazy"><figcaption>絵も音もプログラムも、AIと一緒に</figcaption></figure></li>
        <li><figure><img src="/events/aigamejam-2026/img/photos/dev4.jpg" alt="締め切り前の会場" loading="lazy"><figcaption>17時の締め切りに向けて</figcaption></figure></li>
        <li><figure><img src="/events/aigamejam-2026/img/photos/play4.jpg" alt="審査員がゲームを遊ぶようす" loading="lazy"><figcaption>審査員のみなさんも遊んで講評</figcaption></figure></li>
        <li><figure><img src="/events/aigamejam-2026/img/photos/play1.jpg" alt="試遊会のようす" loading="lazy"><figcaption>最後はみんなで遊びあう試遊会</figcaption></figure></li>
      </ul>

      <h3>支えてくださったみなさん</h3>
      <p>株式会社インフィニットループ様、株式会社スマイルブーム様、株式会社EQUES様、東大発起業weekend様、中島憲一郎様（個人協賛）。
      司会のhagiさん、審査員のみなさま、協力してくださったみなさま、本当にありがとうございました。</p>

      <p>できた9本のゲームは、<a href="/events/aigamejam-2026/">イベントのページ</a>からどれもブラウザで遊べます。
      札幌でゲームを作る人がもっと増えるよう、これからも場をつくっていきます。</p>
    `,
  },
  {
    id: 'n2',
    date: '2026.08.29',
    title: '札幌すごいAIハッカソン2026でゲームのアセット生成自動化アプリを制作、企業賞（HP賞）を獲得しました',
    tag: 'Award',
    url: 'https://hack-2026-summer.sugoiai.org/',
    image: '/assets/hp-award.webp',
    imageAlt: 'HP賞の受賞パネルの前に立つ kociden',
    content: `
      <p>2026年8月29日に Deep Tech CORE SAPPORO で開催された「<a href="https://hack-2026-summer.sugoiai.org/" target="_blank" rel="noopener noreferrer">札幌すごいAIハッカソン 2026夏</a>」に参加し、
      ゲーム開発におけるアセット生成を自動化するアプリ「ゲーム自動化」を制作しました。</p>

      <p>本作品は、株式会社日本HP様より企業賞「<strong>HP賞</strong>」をいただきました。</p>

      <h3>制作したもの</h3>
      <ul>
        <li>生成AIを活用し、ゲーム制作に必要なアセットを自動生成するアプリケーション</li>
        <li>企画・設計・実装までを一人で担当</li>
      </ul>

      <p>ご一緒した参加者の皆さま、運営の札幌すごいAI会の皆さま、スポンサー各社に感謝いたします。<br>
      今回の知見を活かし、引き続きゲーム開発の効率化と新しい体験づくりに取り組んでいきます。</p>
    `,
  },
  {
    id: 'n1',
    date: '2026.01.17',
    title: 'Mラボを開業しました',
    tag: 'Info',
    content: `
      <p>この度、個人事業主として「Mラボ」を開業いたしました。<br>
      北海道大学 工学部 情報エレクトロニクス学科での学びを活かしつつ、Web開発、XRコンテンツ制作、業務システム開発など、幅広い分野での課題解決に取り組んでまいります。</p>

      <h3>主な事業内容</h3>
      <ul>
        <li>Webアプリケーションの企画・開発・運用</li>
        <li>Unityを用いたXRコンテンツ（VR/AR）の制作</li>
        <li>業務効率化ツールの開発（Discord Bot等）</li>
        <li>IT技術に関するコンサルティング</li>
      </ul>

      <p>「ワクワクを実装する」を理念に、クライアント様の想いを形にするお手伝いをさせていただきます。<br>
      今後ともMラボをよろしくお願いいたします。</p>
    `,
  },
];

// ==========================================
// LT（/lt/<slug>/ に個別ページができる）
// スライドは 1280x720 の webp を public/lt/<slug>/slide-01.webp, slide-02.webp ... に置く
// 新しいものを上に追加（一覧の #番号は自動で振られる）
// ==========================================
const slideList = (slug: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `/lt/${slug}/slide-${String(i + 1).padStart(2, '0')}.webp`);

export const TALKS: Talk[] = [
  {
    slug: 'opus55-gamedev',
    title: 'Opus 5.5でゲーム制作が段違いに変わった話',
    subtitle: '実装の99%をAIに任せて、2日でゲームを公開した',
    date: '2026.10',
    event: '札幌AI会',
    minutes: 5,
    tags: ['Claude Opus 5.5', 'Claude Code', 'Unity', 'gpt-image', 'Suno'],
    cover: '/lt/opus55-gamedev/slide-01.webp',
    slides: slideList('opus55-gamedev', 15),
    summary: 'SapporoGameCamp2026 で作った ReNewBage は、実装の99%を Opus 5.5 に任せた。UI はデザインごと提案させ、リグのないモデルもスクリプトで動かした。個人制作では Claude Code・gpt-image・Suno で「AI のチーム」を組み、キャラ差分は400枚以上。2か月でのモデルの伸びと、速く・安くなったことも数字で紹介。',
  },
  {
    slug: 'ore-no-lora',
    title: '俺のLoRAを作ってみた',
    subtitle: '1本の動画から、本人を再現する差分を学習',
    date: '2026.09',
    event: '',
    minutes: 5,
    tags: ['Qwen-Image-2.1', 'LoRA', 'ComfyUI'],
    cover: '/lt/ore-no-lora/slide-02.webp',
    slides: slideList('ore-no-lora', 9),
    summary: 'スマホ動画1本から240フレームを切り出し、30枚に絞って Qwen-Image-2.1 の人物LoRA（rank 32 / 600 steps / RTX 4090で約29分）を学習。生成の30 stepsで像が固まる様子と、条件で「本人度」が変わる話。',
  },
];
