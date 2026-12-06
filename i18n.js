/* =========================================================
   Japanese (ja) translations — English is the source text in
   index.html / main.js. Values may contain <b>/<em>/&amp; where
   the element is rendered with innerHTML (data-i18n-html).
   ========================================================= */
window.I18N = {
  ja: {
    ui: {
      'meta.title': 'ディヌカ・プラバート — ソフトウェアエンジニア',
      'meta.desc': 'ディヌカ・プラバート — LNBTI（日本IT大学）でソフトウェア工学を学ぶ学部生。React、Next.js、Laravel、FastAPI、Java、C#で、フルスタックのWebプラットフォーム、デスクトップシステム、AI支援ツールを開発しています。',
      'meta.ogdesc': 'フルスタックのWebプラットフォーム、デスクトップシステム、AI支援ツール。スリランカのLNBTIでソフトウェア工学を学ぶ学部生。',

      /* nav */
      'nav.aria': 'メインナビゲーション',
      'nav.home': 'ホーム', 'nav.about': '自己紹介', 'nav.work': '制作実績', 'nav.journey': '歩み', 'nav.skills': 'スキル', 'nav.contact': '連絡先',
      'nav.talk': '連絡する',
      'nav.search': 'コマンドメニューを開く',
      'nav.theme': 'ライト／ダークテーマを切り替え',
      'menu.open': 'メニューを開く', 'menu.close': 'メニューを閉じる',
      'lang.aria': '言語を切り替え：English / 日本語',
      'home.aria': 'ホームへ',

      /* hero */
      'hero.over': 'はじめまして、私の名前は',
      'hero.n1': 'ディヌカ', 'hero.n2': 'プラバート',
      'hero.name': 'ディヌカ・プラバート',
      'hero.role': 'ソフトウェアエンジニア ＆ フルスタック開発者',
      'hero.alt': 'ディヌカ・プラバートのポートレート',
      'hero.cue': '「自己紹介」へスクロール',
      'hero.email': 'メール',

      /* stats / marquee */
      'stat.1': '開発したプロジェクト',
      'stat.2': '実務コードで使う言語',
      'stat.3': '年のソフトウェア開発経験',
      'stat.4': 'リリースしたチーム開発',
      'marquee.aria': '使っている技術',

      /* about */
      'about.eyebrow': '01 — 自己紹介',
      'about.h2': 'まずはエンジニア。<em>課題解決者</em>であり続ける。',
      'about.who': '私について',
      'about.big': 'ディヌカです。<b>スリランカのホラナ</b>出身で、<b>LNBTI — 日本IT大学</b>でソフトウェア工学を学ぶ学部生です。',
      'about.p1': '2024年8月から、個人開発とチーム開発を通じて実践的なアプリケーションを作ってきました。JavaとC#による権限別の店舗管理システム、Laravel製のマーケットプレイス、Reactのニュースアプリ、家庭向けサービスのプラットフォーム、そして現在は南部州道路旅客運送局向けのAI支援型苦情管理システムです。',
      'about.p2': 'ソフトウェアの信頼性を支える地味な部分——ハッシュ化したパスワード、パラメータ化したSQL、中途半端に終わらないトランザクション——と、使って心地よいと感じられる見える部分の両方を大切にしています。',
      'about.now': '現在取り組んでいること',
      'about.nowH': '公共交通の苦情を対象にしたRAG検索を構築中',
      'about.nowP': 'OCR → 条文抽出 → 埋め込み（bge-m3）→ pgvector検索。担当者が苦情の根拠となる方針の条文をピンポイントで見つけられます。実際の方針PDF 10件で精度を測定しました。',
      'about.edu': '学歴',
      'about.edu1': 'LNBTI — 日本IT大学', 'about.edu1s': 'ソフトウェア工学 · 学部生',
      'about.edu2': 'ホラナ王立学院（Royal College Horana）', 'about.edu2s': '中等教育',
      'about.how': '仕事の進め方',
      'about.how1': '<b>セキュリティは機能のひとつ。</b>PBKDF2ハッシュ、パラメータ化クエリ、秘密情報をソースに置かない。',
      'about.how2': '<b>現実の業務フローをモデル化する。</b>管理者、マネージャー、レジ担当、職員——役割ごとに必要な画面を用意します。',
      'about.how3': '<b>推測せず、測る。</b>雰囲気ではなく、精度レポートで。',
      'about.loc': '拠点',
      'about.locH': 'ホラナ', 'about.locS': 'スリランカ西部州 · GMT+5:30',

      /* work */
      'work.eyebrow': '02 — 制作実績',
      'work.h2': '<em>設計し、作り、</em>届けてきたものたち。',
      'filter.aria': 'プロジェクトを絞り込む',
      'filter.all': 'すべて', 'filter.web': 'ウェブ', 'filter.desktop': 'デスクトップ', 'filter.ai': 'AI・データ',
      'work.more': 'ラボからのその他の成果',

      /* journey */
      'journey.eyebrow': '03 — 歩み',
      'journey.h2': '2年間、<em>8つの開発</em>、ひとつの方向へ。',
      'role.title': '学生ソフトウェアエンジニア',
      'role.sub': '学業・個人プロジェクト · LNBTI',
      'role.pill': '2024年8月 — 現在',
      'role.t1': '個人・チームのプロジェクトで、<b>React、Node.js、C#/.NET、PHP/Laravel、Java</b>を使ってWebおよびデスクトップアプリケーションを開発。',
      'role.t2': '家庭向けサービスプラットフォーム<b>Home Hero</b>に参加——認証、認可、位置情報トラッキング機能を担当。',
      'role.t3': '<b>iTrust Mobile</b>のマーケットプレイス機能を構築——商品一覧、認証、カート、MySQL連携。',
      'role.t4': 'ユーザー権限、在庫フロー、CRUD、データベース連携、テスト、デバッグを網羅した店舗管理アプリ。',
      'role.t5': '現在は<b>SPRPTA</b>に参加——クライアントモジュールと文書処理ワークフロー（OCR、埋め込みモデル、文書インデックス）を担当。',

      /* skills */
      'skills.eyebrow': '04 — ツールボックス',
      'skills.h2': '<em>仕事</em>を支える技術スタック。',
      'motion.on': 'アニメーション：オン',
      'motion.off': 'アニメーション：オフ',
      'motion.aria': 'アニメーションの切り替え',
      'skills.hintH': 'スキルにカーソルを合わせると、使われているプロジェクトが表示されます。',
      'skills.hintT': 'スキルをタップすると、使われているプロジェクトが表示されます。',
      'used.in': '使用：',

      /* contact + footer */
      'contact.eyebrow': '05 — 連絡先',
      'contact.title': '一緒に、<br/><em>使いたくなるものを</em>作りましょう。',
      'contact.p': 'インターンシップ、共同開発、ソフトウェアについての雑談まで——お気軽にご連絡ください。',
      'contact.copy': 'メールをコピー',
      'contact.loc': '所在地', 'contact.locS': 'スリランカ、ホラナ',
      'footer.name': 'ディヌカ・プラバート',
      'footer.top': 'トップへ戻る ↑',
      'toast.copied': 'メールアドレスをコピーしました！',

      /* dynamic bits */
      'link.Source': 'ソース', 'link.Live demo': 'ライブデモ',
      'view.code': 'コードを見る',
      'view.screens': '{n}枚のスクリーンを見る',
      'open.shots': '{t}のスクリーンショットを開く',

      /* lightbox + palette */
      'lb.aria': 'スクリーンショットビューア', 'lb.close': '閉じる', 'lb.prev': '前へ', 'lb.next': '次へ',
      'pal.aria': 'コマンドメニュー',
      'pal.ph': 'セクション、プロジェクト、操作へ移動…',
      'pal.sections': 'セクション', 'pal.projects': 'プロジェクト', 'pal.screens': 'スクリーンショット', 'pal.actions': '操作',
      'pal.view': '{t}のスクリーンを見る',
      'pal.copy': 'メールアドレスをコピー',
      'pal.theme': 'ライト／ダークテーマを切り替え',
      'pal.gh': 'GitHubプロフィールを開く',
      'pal.li': 'LinkedInプロフィールを開く',
      'pal.empty': '結果がありません — 「java」「ai」「連絡」などを試してください。',
    },

    /* ---------- projects (merged over the English data in main.js) ---------- */
    projects: {
      sprpta: {
        period: '2026年11月 — 現在', type: 'チーム開発 · 開発者5名', url: 'SPRPTA · 職員ポータル（ローカルビルド）',
        tagline: '南部州道路旅客運送局向けの、AI支援型の苦情・提案管理システム。',
        points: [
          '公共交通に関する苦情を、<b>事務職員、地区責任者、会長、管理者、苦情申立人</b>の間で登録・振り分け・追跡・解決します。',
          '<b>申立人ポータル</b>を構築——苦情と提案のタブを持つ「マイアクティビティ」ページと、台帳に載る前にレベル1職員が確認する提案フロー。',
          '<b>RAG文書パイプライン</b>を担当：OCR（シンハラ語＋英語）→ 条文抽出 → bge-m3埋め込み → 方針PDFに対するpgvector検索。',
          '<b>実際の方針PDF 10件</b>でAIの引用精度を測定し、各条文に文書名を付けて埋め込むことで精度を改善しました。',
        ],
        role: '<b>担当：</b>クライアントモジュールと文書処理／RAGコンポーネント（35件以上のコミット）。',
        caps: [
          'サインイン — メールまたは電話番号',
          '事務職員ダッシュボード — クイック入力と要対応項目',
          '会長向け概要とAIアナリストパネル',
          '地区責任者ダッシュボード — 判断待ちの緊急案件',
          'ステータスで絞り込める苦情台帳',
          'システム管理者 — 稼働状況と「注目すべき一点」',
          '統計とレポート',
          '苦情申立人ポータル',
          'バスと許可証の検索',
        ],
      },
      homehero: {
        period: '2025年9月 — 11月', type: 'チーム開発 · 開発者5名',
        tagline: 'スリランカの家庭と、確認済みの家事・住宅サービス事業者をつなぐフルスタックプラットフォーム。',
        points: [
          '利用者は、ガーデニング、清掃、ペットケア、配管、エアコン修理の事業者を見つけ、数分で予約できます。',
          'ReactフロントエンドとNode/Express APIにわたり、<b>認証、認可、位置情報トラッキング</b>を実装。',
          'ゲストの利用体験を改善——ログイン／登録後の<b>プロフィールへのリダイレクト</b>と、ゲストの位置情報を顧客登録へ引き継ぐ処理。',
          '事業者プロフィールに、クリックで拡大できる<b>過去の仕事のスライドショー</b>と、問い合わせのメール通知を追加。',
        ],
        role: '<b>担当：</b>認証、認可、位置情報機能、クライアントUX（30件以上のコミット）。',
        caps: [
          'ランディングページ — グラスモーフィズムのヒーロー',
          'アカウントログイン',
          '会社概要 — スリランカの人々の暮らし方に寄り添って',
        ],
      },
      'itrust-web': {
        period: '2025年5月 — 8月', type: '個人開発',
        tagline: '認定中古iPhoneのマーケットプレイス——閲覧、前金での予約、注文の追跡。',
        points: [
          '検索付きカタログ、<b>カートと前金予約</b>、確認コード付きの注文履歴。',
          '管理画面：売上・注文・在庫ダッシュボード、画像アップロード付きの端末CRUD、注文承認——<b>ミドルウェアで保護</b>。',
          'ショップ、アカウント、管理画面のすべてに対応した、モバイル専用メニュー付きのレスポンシブなダークUI。',
          'Vercel向けの<b>バックエンド不要の静的ビルド</b>（カートはlocalStorage）と、フルアプリ用のDockerおよびRender設定を同梱。',
        ],
        caps: [
          'ホーム —「上質なiPhoneを、正直な価格で。」',
          'お客様ログイン',
          '商品カタログ',
          '注目の端末と選ばれる理由',
          '前金の概要付きカート',
          '管理ダッシュボード — 売上、注文、在庫',
          '注文承認キュー',
          'モバイル — ホーム',
          'モバイル — 商品',
        ],
      },
      insightnow: {
        period: '2025年5月 — 6月', type: '個人開発',
        tagline: 'ガラス調デザインのグローバルニュースアプリ——ReactフロントエンドとNewsAPI向けExpressプロキシ。',
        points: [
          '世界のトピックを検索し、<b>カテゴリ</b>（トレンド、テクノロジー、ビジネス、スポーツ、科学）で閲覧できます。',
          'Expressバックエンドが<b>NewsAPIを中継</b>するため、APIキーがブラウザに渡ることはありません。',
          '記事の保存、ライト／ダーク切り替え、映画のような動画ヒーロー——完全レスポンシブ。',
        ],
        caps: [
          'ホーム — ガラス調の検索カード',
          '検索結果',
          'モバイル — ホーム',
          'モバイル — 検索',
        ],
      },
      'itrust-desktop': {
        period: '2025年1月 — 4月', type: '個人開発', url: 'Java Swing · デスクトップアプリ',
        tagline: '携帯ショップ向けのデスクトップ店舗管理システム——純粋なJavaで作った、整理されたレイヤードMVC。',
        points: [
          '<b>管理者、マネージャー、店舗スタッフ、技術者</b>向けの権限別メニュー。カタログ、スタッフ、価格設定、POS会計。',
          '会計と明細は<b>1つのデータベーストランザクション</b>で保存。DB呼び出しはイベントディスパッチスレッドの外で実行され、UIが固まりません。',
          'SQLはすべてパラメータ化したDAOに集約。<b>ソルト付きPBKDF2</b>ハッシュで、旧来の平文パスワードも自動的に移行。',
          'Swingで<b>一から書き下ろしたモダンなUIキット</b>——角丸の入力欄、影付きカード、スタイル付きテーブル、サイドバー。',
        ],
        caps: [
          '分割画面のログイン',
          '店舗の最新統計を表示する管理ダッシュボード',
          '端末カタログ管理',
          'POS会計',
          'マネージャーによる価格設定',
          'スタッフアカウント管理',
          '会計用に端末を選択',
        ],
      },
      'iphone-shop': {
        period: '授業課題', type: '個人開発', url: 'C# WinForms · デスクトップアプリ',
        tagline: 'iPhone店を運営するためのWindows Formsアプリ——在庫、販売、会計、ユーザー管理。',
        points: [
          '<b>管理者、マネージャー、レジ担当</b>それぞれのダッシュボード——在庫、本日の売上、低在庫アラート、ユーザー管理。',
          'カート付きのレジPOSと、在庫を超えて販売できない<b>オール・オア・ナッシングの会計処理</b>。テキスト形式の請求書。',
          'グラフ付きのマネージャー分析と<b>CSVエクスポート</b>。端末画像とIMEI検索付きの在庫管理。',
          'PBKDF2によるパスワードハッシュ。初回ログイン時に自動でアップグレード。',
        ],
        caps: [
          'ログイン',
          '在庫グラフ付きマネージャーダッシュボード',
          '管理ダッシュボード',
          'レジ担当のPOS',
          '在庫管理',
          'CSVエクスポート付き売上分析',
        ],
      },
    },

    /* ---------- "more from the lab" cards (same order as MINI) ---------- */
    mini: [
      { title: '高度データベースシステム', text: 'PostgreSQLでのストアドプロシージャ、ユーザー定義関数、トリガー、ビュー。ロール、権限、COMMIT/ROLLBACKトランザクション、インデックスも扱いました。' },
      { title: 'ネットワーク環境でのWebアプリ配備', text: 'チーム課題：6台のコンピュータをスイッチで接続したLANでWebアプリを提供。アドレス割り当てのDHCPと、名前解決のDNSレコードを設定しました。' },
      { title: 'データ構造とアルゴリズム', text: 'Javaでの一からの実装：AVL木・二分探索木、連結リスト、循環キュー、スタック、クイック／マージ／挿入ソート、ハノイの塔。' },
    ],

    /* ---------- timeline (same order as TIMELINE) ---------- */
    timeline: [
      { when: '2026年11月 — 現在', text: 'AI支援型の苦情管理プラットフォーム——クライアントモジュールとRAGパイプライン。' },
      { when: '2025年9月 — 11月', text: 'チームで開発したフルスタックのサービスプラットフォーム——認証と位置情報機能。' },
      { when: '2025年5月 — 8月', text: '認定中古iPhone向けのLaravel製マーケットプレイス。' },
      { when: '2025年5月 — 6月', text: 'NewsAPIを使ったReact＋Expressのニュースアプリ。' },
      { when: '2025年1月 — 4月', text: '独自のSwing UIキットを備えた、レイヤードMVCの店舗管理システム。' },
      { when: '2024年8月', title: 'LNBTIに入学', text: 'LNBTI（日本IT大学）でソフトウェア工学の学びをスタート。' },
    ],

    /* ---------- skills (same order as SKILLS) ---------- */
    skills: [
      { title: '言語', note: 'リポジトリで使われている言語。', items: [['Java', 'iTrust Desktop · DSA'], ['C#', 'iPhone Shop System'], ['C++', '授業課題と個人学習'], ['PHP', 'iTrust Mobile'], ['JavaScript', 'HomeHero · InsightNow · iTrust Mobile'], ['TypeScript', 'SPRPTA'], ['Python', 'SPRPTAのバックエンドとRAG'], ['SQL', '全プロジェクト + 高度データベース']] },
      { title: 'フロントエンド', note: '使っていて楽しいインターフェース。', items: [['React', 'HomeHero · InsightNow · SPRPTA'], ['Next.js', 'SPRPTA'], ['Tailwind CSS', 'SPRPTA · iTrust Mobile'], ['Blade', 'iTrust Mobile'], ['HTML & CSS', 'あらゆる場面（このサイトも含む）'], ['レスポンシブデザイン', 'iTrust Mobile · InsightNow']] },
      { title: 'バックエンドとAPI', note: 'ロジック、認証、データの流れ。', items: [['Node.js', 'HomeHero · InsightNow'], ['Express', 'HomeHero · InsightNow'], ['Laravel', 'iTrust Mobile'], ['FastAPI', 'SPRPTA'], ['REST API', 'HomeHero · SPRPTA · InsightNow'], ['認証とRBAC', '作成したすべての多権限システム']] },
      { title: 'デスクトップ', note: '業務向けアプリケーション。', items: [['Java Swing', 'iTrust Desktop'], ['JDBC', 'iTrust Desktop'], ['WinForms', 'iPhone Shop System'], ['.NET Framework', 'iPhone Shop System'], ['MVCアーキテクチャ', 'iTrust Desktop · iTrust Mobile']] },
      { title: 'データとAI', note: '保存し、探し、推論する。', items: [['PostgreSQL', 'SPRPTA · HomeHero · 高度データベース'], ['MySQL', 'iTrust · iPhone Shop'], ['pgvector', 'SPRPTAの方針検索'], ['LangChain', 'SPRPTA'], ['埋め込み（bge-m3）', 'SPRPTA（Ollama経由）'], ['OCR（Tesseract）', 'SPRPTA — シンハラ語＋英語のPDF']] },
      { title: 'ツールと実践', note: '仕事の進め方を支えるもの。', items: [['Git & GitHub', '全プロジェクト'], ['Docker', 'iTrust Mobile'], ['Vercel', 'HomeHero · InsightNow · iTrust · このサイト'], ['OOP', 'JavaとC#のプロジェクト'], ['UML', 'iPhone Shop System'], ['ネットワーク（DHCP/DNS）', 'ネットワーク配備プロジェクト']] },
    ],
  },
};
