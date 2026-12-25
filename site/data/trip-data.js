export const TRIP_META = {
  title: '箱根 1泊2日 温泉＆大涌谷トリップ',
  subtitle: '新宿発ロマンスカーで巡る、天成園と冬の箱根旅',
  startDate: '2027-01-10',
  endDate: '2027-01-11',
  dateDisplay: '2027年1月10日（日）〜 1月11日（月・成人の日）',
  meetingPoint: '新宿駅 小田急線 西口地上改札前（ロマンスカーホーム2・3番線）',
  hotel: {
    name: '箱根湯本温泉 天成園',
    address: '神奈川県足柄下郡箱根町湯本682',
    checkIn: '15:00',
    checkOut: '10:00',
    baggageNote:
      'チェックイン前の荷物預かりに対応（フロント受付）。到着後すぐ預けて身軽に大涌谷へ向かえます。',
    accessNote:
      '箱根湯本駅から徒歩約12分。箱根湯本駅発の温泉旅館送迎バス「Aコース（滝通り方面・片道200円）」は約5分（10:45頃〜運行開始のため午前早めは徒歩が確実）。',
    url: 'https://www.tenseien.co.jp/',
  },
  disclaimer:
    '掲載の時刻・料金・営業時間は土休日ダイヤおよび冬季営業（12〜1月）の公式基準目安です。2027年1月10日・11日の最新ダイヤ・運休情報は出発前に各公式サイトでご確認ください。',
};

export const ROMANCECAR_OPTIONS = [
  {
    id: 'early',
    name: 'はこね号（早朝便目安）',
    departure: '08:00',
    arrival: '09:20',
    note: '大涌谷を混雑前にゆったり回れる最速スタート',
  },
  {
    id: 'recommended',
    name: 'はこね号（おすすめ便目安）',
    departure: '08:30',
    arrival: '09:50',
    note: '新宿集合と現地観光のバランスが最も良い王道ダイヤ',
  },
  {
    id: 'relaxed',
    name: 'はこね号（ゆったり便目安）',
    departure: '09:00',
    arrival: '10:25',
    note: '朝に少し余裕を持ちたい方向け。大涌谷には昼頃到着',
  },
  {
    id: 'late',
    name: 'はこね号（遅め便目安）',
    departure: '10:00',
    arrival: '11:25',
    note: '箱根湯本到着後、送迎バス利用もしやすい時間帯',
  },
];

export const TIMELINE_DAY1 = [
  {
    id: 'd1-meet',
    time: '08:15',
    endTime: '08:30',
    title: '新宿駅 合流＆乗車準備',
    category: 'transport',
    spot: '新宿駅 小田急線 西口地上改札前',
    summary:
      'ロマンスカー発車15分前に合流。ホーム（2・3番線）周辺で飲み物や軽食を購入。',
    details: [
      '小田急ロマンスカーは乗車日の1ヶ月前10:00から予約可能（1/10分は12/10発売）。',
      '箱根フリーパス（新宿発・2日間 6,100円）を事前または当日購入しておくと乗り降りがスムーズ。',
    ],
    officialUrl: 'https://www.odakyu.jp/romancecar/',
    officialLabel: '小田急ロマンスカー公式',
  },
  {
    id: 'd1-romancecar',
    time: '08:30',
    endTime: '09:50',
    title: '小田急ロマンスカーで箱根湯本へ',
    category: 'transport',
    spot: '新宿駅 → 箱根湯本駅（所要約80分）',
    summary: '全席指定の快適な特急移動。車窓を眺めながら箱根湯本へ直行。',
    details: [
      '特急料金：チケットレス 1,150円／窓口購入 1,200円（片道・大人）。',
      '三連休中日のため早めの座席指定が安心（展望席狙いは発売直後推奨）。',
    ],
    officialUrl: 'https://www.odakyu.jp/romancecar/timetable/',
    officialLabel: 'ロマンスカー時刻表を確認',
  },
  {
    id: 'd1-tenseien-bag',
    time: '10:05',
    endTime: '10:20',
    title: '箱根湯本温泉 天成園に荷物を預ける',
    category: 'hotel',
    spot: '箱根湯本温泉 天成園（箱根湯本駅から徒歩約12分）',
    summary:
      'フロントに宿泊荷物を預けて身軽に観光スタート。冬の防寒具・手袋だけ手元に残す。',
    details: [
      '徒歩ルートは早川沿いの平坦な道中心で約12分。',
      '10:45頃以降は箱根湯本駅前から温泉旅館送迎バス「Aコース（滝通り方面・200円）」も利用可能。',
      '大涌谷は標高約1,044mで箱根湯本より5〜8℃低いため、防寒対策をして出発。',
    ],
    officialUrl: 'https://www.tenseien.co.jp/access/',
    officialLabel: '天成園 アクセス・送迎バス公式',
  },
  {
    id: 'd1-tozan',
    time: '10:35',
    endTime: '11:55',
    title: '登山電車・ケーブルカー・ロープウェイで大涌谷へ',
    category: 'transport',
    spot: '箱根湯本 → 強羅 → 早雲山 → 大涌谷',
    summary:
      '箱根の乗り物を乗り継ぐゴールデンコース！スイッチバックと空中散歩を満喫。',
    details: [
      '箱根登山電車（箱根湯本→強羅）：約40分。',
      '箱根登山ケーブルカー（強羅→早雲山）：約10分。',
      '箱根ロープウェイ（早雲山→大涌谷）：約8分（冬季12〜1月営業 9:00〜16:15）。',
      '※強風・悪天候・火山ガス規制でロープウェイが運休になる場合があるため当日公式運行情報を確認。',
    ],
    officialUrl: 'https://www.hakonenavi.jp/transportation/',
    officialLabel: '箱根ナビ 運行状況を確認',
  },
  {
    id: 'd1-owakudani',
    time: '12:00',
    endTime: '14:00',
    title: '大涌谷 観光＆ランチ（黒たまご）',
    category: 'sightseeing',
    spot: '大涌谷（標高約1,044m）',
    summary:
      '噴煙立ち上る迫力の景観と冬の澄んだ空気越しの富士山ビュー。名物「黒たまご」を味わう。',
    details: [
      '大涌谷くろたまご館：1個食べると7年寿命が延びると言われる名物「黒たまご」。',
      '箱根ジオミュージアムや大涌谷駅食堂で温かいランチ（特製大涌谷カレー等）。',
      '冬季ロープウェイ最終（16:15）に余裕を持って14:00過ぎには下山開始が安全。',
    ],
    officialUrl: 'https://www.owakudani.com/',
    officialLabel: '大涌谷くろたまご館 公式',
  },
  {
    id: 'd1-return-hotel',
    time: '14:05',
    endTime: '15:15',
    title: '大涌谷から箱根湯本へ下山 → 天成園チェックイン',
    category: 'hotel',
    spot: '大涌谷 → 早雲山 → 強羅 → 箱根湯本 → 天成園',
    summary:
      '15:00チェックインに合わせて天成園へ帰還。預けていた荷物を受け取りお部屋へ。',
    details: [
      '復路も箱根フリーパスがあればロープウェイ・ケーブルカー・登山電車すべて乗車可能。',
      '箱根湯本駅から天成園へは送迎バス「Aコース（200円）」利用で楽に移動可能。',
    ],
    officialUrl: 'https://www.tenseien.co.jp/',
    officialLabel: '天成園 公式サイト',
  },
  {
    id: 'd1-onsen',
    time: '15:45',
    endTime: '17:30',
    title: '庭園「玉簾の瀧」散策 ＆ 天空大露天風呂',
    category: 'hotel',
    spot: '天成園 庭園・屋上露天風呂',
    summary:
      '日没前に庭園のパワースポット「玉簾の瀧」「玉簾神社」を散策し、屋上の開放感抜群な露天風呂へ。',
    details: [
      '全長17mの「天空大露天風呂」は冬の冷たい空気と温かい湯のコントラストが最高。',
      '館内で浴衣を選んでゆったり過ごせます。',
    ],
    officialUrl: 'https://www.tenseien.co.jp/spa/',
    officialLabel: '天成園 温泉案内',
  },
  {
    id: 'd1-dinner',
    time: '18:00',
    endTime: '20:30',
    title: '夕食＆夜の温泉タイム',
    category: 'food',
    spot: '天成園 レストラン＆大浴場',
    summary:
      '和洋中のライブキッチン付きバイキングを満喫。食後はひと休みしてもう一度温泉へ。',
    details: [
      '夕食の時間はチェックイン時の案内枠に合わせて調整。',
      '翌朝の朝風呂＆朝食に備えてゆったり就寝。',
    ],
    officialUrl: 'https://www.tenseien.co.jp/restaurant/',
    officialLabel: '天成園 お食事案内',
  },
];

export const DAY2_PLANS = {
  ashinoko: {
    id: 'ashinoko',
    label: 'プランA：芦ノ湖・箱根神社 王道コース',
    description:
      'チェックアウト後に元箱根へ足を伸ばし、箱根神社「平和の鳥居」と芦ノ湖の冬景色を満喫するアクティブプラン。',
    extraCostPerPerson: 0,
    items: [
      {
        id: 'd2a-morning',
        time: '07:30',
        endTime: '09:30',
        title: '朝風呂 ＆ 朝食ビュッフェ',
        category: 'hotel',
        spot: '天成園',
        summary: '朝の澄んだ空気の中で天空大露天風呂を堪能し、朝食へ。',
        details: ['チェックアウトは10:00。余裕を持って荷造りを完了。'],
        officialUrl: 'https://www.tenseien.co.jp/',
        officialLabel: '天成園 公式サイト',
      },
      {
        id: 'd2a-checkout',
        time: '10:00',
        endTime: '10:30',
        title: 'チェックアウト ＆ 箱根湯本駅で荷物預け',
        category: 'hotel',
        spot: '天成園 → 箱根湯本駅',
        summary:
          '送迎バスまたは徒歩で箱根湯本駅へ。駅のコインロッカーやキャリーサービスを活用。',
        details: [
          '箱根湯本駅周辺にはコインロッカー多数あり。大きめ荷物は早めに確保。',
        ],
        officialUrl: 'https://www.hakonenavi.jp/',
        officialLabel: '箱根ナビ 公式',
      },
      {
        id: 'd2a-shrine',
        time: '10:40',
        endTime: '13:30',
        title: '元箱根・箱根神社＆芦ノ湖畔ランチ',
        category: 'sightseeing',
        spot: '元箱根港・箱根神社（箱根登山バスで約35分）',
        summary:
          '杉並木を抜けて箱根神社へ参拝。芦ノ湖に浮かぶ「平和の鳥居」と冬の湖畔ランチを楽しむ。',
        details: [
          '箱根登山バス（H路線など）も箱根フリーパスで乗車可能。',
          '成人の日の連休最終日は平和の鳥居の撮影列が伸びやすいため午前着がおすすめ。',
        ],
        officialUrl: 'https://hakonejinja.or.jp/',
        officialLabel: '箱根神社 公式サイト',
      },
      {
        id: 'd2a-shopping',
        time: '14:10',
        endTime: '15:45',
        title: '箱根湯本駅前商店街で食べ歩き＆お土産選び',
        category: 'food',
        spot: '箱根湯本駅前商店街',
        summary:
          '温泉まんじゅう、かまぼこ、ティラミスなど食べ歩き＆お土産購入タイム。',
        details: [
          '定番：ちもと（湯もち）、籠清（揚げかまぼこ）、丸嶋本店（温泉まんじゅう）など。',
        ],
        officialUrl: 'https://www.hakoneyumoto.com/',
        officialLabel: '箱根湯本観光協会 公式',
      },
      {
        id: 'd2a-return',
        time: '16:00',
        endTime: '17:20',
        title: '小田急ロマンスカーで新宿へ帰着・解散',
        category: 'transport',
        spot: '箱根湯本駅 → 新宿駅（所要約80分）',
        summary: '座ってゆったり帰京。新宿駅到着後、解散。',
        details: [
          '連休最終日の夕方上りロマンスカーは満席になりやすいため、往路と合わせて事前予約必須。',
        ],
        officialUrl: 'https://www.odakyu.jp/romancecar/timetable/',
        officialLabel: 'ロマンスカー時刻表を確認',
      },
    ],
  },
  yumoto: {
    id: 'yumoto',
    label: 'プランB：彫刻の森＆箱根湯本 ゆったりコース',
    description:
      '移動負担を抑えつつ、彫刻の森美術館のアート体験と箱根湯本の食べ歩きをマイペースに楽しむプラン。',
    extraCostPerPerson: 1800,
    items: [
      {
        id: 'd2b-morning',
        time: '07:30',
        endTime: '09:30',
        title: '朝風呂 ＆ 朝食ビュッフェ',
        category: 'hotel',
        spot: '天成園',
        summary: '朝の露天風呂で体を温め、ゆっくり朝食をいただく。',
        details: ['チェックアウトは10:00。'],
        officialUrl: 'https://www.tenseien.co.jp/',
        officialLabel: '天成園 公式サイト',
      },
      {
        id: 'd2b-checkout',
        time: '10:00',
        endTime: '10:30',
        title: 'チェックアウト ＆ 箱根湯本駅で荷物預け',
        category: 'hotel',
        spot: '天成園 → 箱根湯本駅',
        summary: '荷物を駅のロッカーに預けて箱根登山電車へ。',
        details: ['彫刻の森駅は箱根湯本駅から箱根登山電車で約35分。'],
        officialUrl: 'https://www.hakonenavi.jp/',
        officialLabel: '箱根ナビ 公式',
      },
      {
        id: 'd2b-museum',
        time: '10:45',
        endTime: '13:15',
        title: '彫刻の森美術館 散策＆足湯',
        category: 'sightseeing',
        spot: '彫刻の森美術館（彫刻の森駅から徒歩約2分）',
        summary:
          'ピカソ館やステンドグラスの塔「幸せをよぶシンフォニー彫刻」、敷地内の天然温泉足湯を満喫。',
        details: [
          '入館料目安：大人 2,000円（箱根フリーパス提示またはWEB前売で割引あり・約1,800円）。',
          '屋外展示が多いため暖かい服装で鑑賞。',
        ],
        officialUrl: 'https://www.hakone-oam.or.jp/',
        officialLabel: '彫刻の森美術館 公式',
      },
      {
        id: 'd2b-shopping',
        time: '13:55',
        endTime: '15:45',
        title: '箱根湯本でランチ＆食べ歩き・お土産',
        category: 'food',
        spot: '箱根湯本駅前商店街',
        summary: '湯葉丼や蕎麦ランチのあと、商店街でスイーツ＆お土産巡り。',
        details: [
          '人気ランチ店は混雑しやすいため、少し時間をずらすとスムーズ。',
        ],
        officialUrl: 'https://www.hakoneyumoto.com/',
        officialLabel: '箱根湯本観光協会 公式',
      },
      {
        id: 'd2b-return',
        time: '16:00',
        endTime: '17:20',
        title: '小田急ロマンスカーで新宿へ帰着・解散',
        category: 'transport',
        spot: '箱根湯本駅 → 新宿駅（所要約80分）',
        summary: '余韻に浸りながら新宿へ帰着・解散。',
        details: ['連休最終日の上り特急券は事前予約が確実。'],
        officialUrl: 'https://www.odakyu.jp/romancecar/timetable/',
        officialLabel: 'ロマンスカー時刻表を確認',
      },
    ],
  },
};

export const BUDGET_DEFAULTS = {
  people: 2,
  freepassPerPerson: 6100,
  regularFareRoundTripPerPerson: 6320,
  romancecarOneWayTicketless: 1150,
  romancecarOneWayWindow: 1200,
  hotelPerPerson: 22000,
  foodAndSouvenirPerPerson: 8000,
  extraActivityPerPerson: 0,
};

export const DEFAULT_CHECKLIST = [
  {
    id: 'chk-rc-out',
    label: '往路ロマンスカー予約（1/10 新宿→箱根湯本）',
    category: '事前予約',
    checked: false,
  },
  {
    id: 'chk-rc-in',
    label: '復路ロマンスカー予約（1/11 箱根湯本→新宿）',
    category: '事前予約',
    checked: false,
  },
  {
    id: 'chk-freepass',
    label: '箱根フリーパス（2日間・新宿発）購入',
    category: '事前予約',
    checked: false,
  },
  {
    id: 'chk-hotel',
    label: '天成園 予約確認（チェックイン15:00 / 荷物預け）',
    category: '事前予約',
    checked: false,
  },
  {
    id: 'chk-winter',
    label: '防寒具（ダウン・マフラー・手袋・カイロ ※大涌谷は氷点下付近）',
    category: '持ち物',
    checked: false,
  },
  {
    id: 'chk-shoes',
    label: '歩きやすい靴（箱根湯本〜天成園の徒歩・大涌谷散策用）',
    category: '持ち物',
    checked: false,
  },
  {
    id: 'chk-battery',
    label: 'モバイルバッテリー（寒さでスマホ電池が減りやすいため）',
    category: '持ち物',
    checked: false,
  },
  {
    id: 'chk-cash',
    label: '小銭・現金（送迎バス200円・黒たまご・神社賽銭・食べ歩き用）',
    category: '持ち物',
    checked: false,
  },
];

export const OFFICIAL_LINKS = [
  {
    title: '小田急ロマンスカー 公式・時刻表・予約',
    description: '土休日ダイヤ・空席照会・チケットレス予約',
    url: 'https://www.odakyu.jp/romancecar/',
  },
  {
    title: '箱根湯本温泉 天成園 公式サイト',
    description: 'アクセス・送迎バス・温泉・お食事・よくある質問',
    url: 'https://www.tenseien.co.jp/',
  },
  {
    title: '箱根ナビ（運行状況・箱根フリーパス）',
    description: 'ロープウェイ・登山電車・ケーブルカーの当日運行状況と料金',
    url: 'https://www.hakonenavi.jp/',
  },
  {
    title: '大涌谷くろたまご館 公式サイト',
    description: '大涌谷の営業時間・規制情報・黒たまご案内',
    url: 'https://www.owakudani.com/',
  },
  {
    title: '箱根湯本観光協会 公式サイト',
    description: '箱根湯本商店街のグルメ・お土産・温泉旅館送迎バス案内',
    url: 'https://www.hakoneyumoto.com/',
  },
];
