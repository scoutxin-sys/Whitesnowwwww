import type { Lang, Season } from '../types/route';

const ui = {
  appTitle: { zh: '北海道行程手册', en: 'Hokkaido Trip Guide', ja: '北海道旅のしおり' },
  appSubtitle: {
    zh: '离线也能看的旅行行程',
    en: 'Day-trip plans that work offline',
    ja: 'オフラインでも見られる旅程',
  },
  all: { zh: '全部', en: 'All', ja: 'すべて' },
  allRegions: { zh: '全部区域', en: 'All areas', ja: 'すべてのエリア' },
  allSeasons: { zh: '全部季节', en: 'All seasons', ja: 'すべての季節' },
  tripsCount: { zh: '条行程', en: 'trips', ja: '件' },
  tripsCountOne: { zh: '条行程', en: 'trip', ja: '件' },
  noRoutes: { zh: '这个季节暂时还没有行程', en: 'No trips for this season yet', ja: 'この季節の旅程はまだありません' },
  back: { zh: '返回', en: 'Back', ja: '戻る' },
  notFound: { zh: '找不到这条行程', en: 'Trip not found', ja: '旅程が見つかりません' },
  backHome: { zh: '回到首页', en: 'Back to home', ja: 'トップへ戻る' },
  checkedAt: { zh: '核对日期', en: 'Last checked', ja: '確認日' },
  staleBadge: { zh: '待复核', en: 'Needs re-check', ja: '要再確認' },
  staleNote: {
    zh: '这条行程的资料超过30天没有复核，票价、时间可能已经变了，出发前请看官网。',
    en: 'This trip hasn\'t been re-checked in over 30 days — fares and times may have changed, so check the official sites before you go.',
    ja: 'この旅程は30日以上再確認されていません。料金や時間が変わっている可能性があるので、出発前に公式サイトをご確認ください。',
  },
  fourSeasons: { zh: '四季风景', en: 'Through the seasons', ja: '四季の風景' },
  language: { zh: '语言', en: 'Language', ja: '言語' },

  tabTimeline: { zh: '时间表', en: 'Schedule', ja: 'スケジュール' },
  tabTransport: { zh: '交通', en: 'Getting There', ja: '交通' },
  tabSpots: { zh: '景点', en: 'Sights', ja: '見どころ' },
  tabFood: { zh: '美食人文', en: 'Food & Culture', ja: 'グルメ・文化' },
  tabTips: { zh: '注意事项', en: 'Tips', ja: '注意事項' },

  mode: { zh: '方式', en: 'Mode', ja: '交通手段' },
  duration: { zh: '时长', en: 'Time', ja: '所要時間' },
  fare: { zh: '费用', en: 'Fare', ja: '料金' },
  boarding: { zh: '上车地点', en: 'Board at', ja: '乗り場' },
  totalTime: { zh: '用时', en: 'Time', ja: '所要時間' },
  totalFare: { zh: '费用', en: 'Cost', ja: '費用' },
  pros: { zh: '优点', en: 'Good for', ja: 'メリット' },
  cons: { zh: '要注意', en: 'Watch out for', ja: 'デメリット' },
  inTimeline: { zh: '时间表用的就是这种', en: 'Used in the schedule', ja: 'スケジュールはこのルート' },
  routeSteps: { zh: '分段路线', en: 'Step by step', ja: 'ルートの詳細' },
  transportIntro: {
    zh: '去法不止一种，按预算、时间和同行人数挑一个就好。点开每种方案可以看分段路线。',
    en: "There's more than one way to get there. Pick by budget, time and group size — tap an option to see each leg.",
    ja: '行き方はいろいろ。予算・時間・人数に合わせて選んでください。タップすると区間ごとの詳細が見られます。',
  },

  openingHours: { zh: '开放时间', en: 'Hours', ja: '開園時間' },
  ticket: { zh: '门票', en: 'Admission', ja: '入園料' },
  highlights: { zh: '看点', en: 'Highlights', ja: '見どころ' },
  limitedEvents: { zh: '限定活动', en: 'Seasonal Events', ja: '期間限定イベント' },
  backstory: { zh: '背后的故事', en: 'The story behind it', ja: '知っておきたいストーリー' },
  exhibits: { zh: '展馆解说', en: 'Exhibit guide', ja: '施設ガイド' },
  story: { zh: '小故事', en: 'A little story', ja: 'こぼれ話' },
  viewingTip: { zh: '观看小贴士', en: 'Viewing tip', ja: '観覧のコツ' },
  period: { zh: '时间', en: 'When', ja: '期間' },

  food: { zh: '美食', en: 'Food', ja: 'グルメ' },
  culture: { zh: '人文', en: 'Culture', ja: '文化・街歩き' },
  where: { zh: '地点', en: 'Where', ja: '場所' },
  price: { zh: '价格', en: 'Price', ja: '価格' },

  sources: { zh: '资料来源', en: 'Sources', ja: '参考情報' },
  sourcesNote: {
    zh: '票价、时间可能变动，出发前请以官方信息为准。',
    en: 'Fares and times can change. Please check official sources before you go.',
    ja: '料金や時刻は変わることがあります。お出かけ前に公式情報をご確認ください。',
  },

  offline: { zh: '离线模式', en: 'Offline', ja: 'オフライン' },
  updateReady: { zh: '有新版本', en: 'Update available', ja: '新しいバージョンがあります' },
  reload: { zh: '刷新', en: 'Reload', ja: '更新' },
  offlineReady: {
    zh: '已可离线使用',
    en: 'Ready to use offline',
    ja: 'オフラインで使えます',
  },
  close: { zh: '关闭', en: 'Close', ja: '閉じる' },
  overviewCardTitle: { zh: '北海道总览', en: 'Hokkaido at a glance', ja: '北海道ガイド' },
  overviewCardText: {
    zh: '先了解北海道：整体介绍与评价，东南西北 × 春夏秋冬的风景、动植物、历史和美食。',
    en: 'Start here: an introduction and honest verdict, then north, south, east and west through all four seasons — landscape, wildlife, history and food.',
    ja: 'まずはここから。北海道の概要と評価、東西南北×春夏秋冬の風景・動植物・歴史・グルメ。',
  },
  overviewPros: { zh: '优点', en: 'Highlights', ja: 'ここが魅力' },
  overviewCons: { zh: '要注意的地方', en: 'Things to know', ja: '気をつけたいこと' },
  verdict: { zh: '整体评价', en: 'Verdict', ja: '総評' },
  byRegionSeason: { zh: '东南西北 × 春夏秋冬', en: 'Region by region, season by season', ja: '東西南北 × 春夏秋冬' },
  relatedTrips: { zh: '相关行程', en: 'Trips here', ja: 'このエリアの旅程' },
  noTripsYet: { zh: '这个区域暂时还没有详细行程。', en: 'No detailed trips for this area yet.', ja: 'このエリアの詳しい旅程はまだありません。' },
  compassN: { zh: '北', en: 'N', ja: '北' },
  compassS: { zh: '南', en: 'S', ja: '南' },
  compassE: { zh: '东', en: 'E', ja: '東' },
  compassW: { zh: '西', en: 'W', ja: '西' },
  compassC: { zh: '中', en: 'C', ja: '中' },
  cultureTopics: { zh: '文化专题', en: 'Culture guides', ja: '文化特集' },
  cultureTopicsText: {
    zh: '阿伊努文化、节日日历、北海道遗产、酒与饮料、拉面地图',
    en: 'Ainu culture, festival calendar, Hokkaido Heritage, drinks and a ramen map',
    ja: 'アイヌ文化、まつりカレンダー、北海道遺産、お酒と飲みもの、ラーメンマップ',
  },
  moreTopics: { zh: '更多文化专题', en: 'More culture guides', ja: 'ほかの文化特集' },
  keyPlaces: { zh: '重点景点（点开看详情）', en: 'Key places (tap for details)', ja: '主な見どころ（タップで詳細）' },
  bestSeason: { zh: '最佳季节', en: 'Best time', ja: 'ベストシーズン' },
  placeHistory: { zh: '历史发展', en: 'History', ja: '歴史の歩み' },
  famousPeople: { zh: '名人故事', en: 'People & stories', ja: 'ゆかりの人物' },
  localCustoms: { zh: '乡土风俗', en: 'Local customs', ja: '郷土の風習' },
  localFood: { zh: '乡土美食', en: 'Local food', ja: '郷土グルメ' },
  foodStory: { zh: '由来与小故事', en: 'How it began', ja: '由来とこぼれ話' },
  accessFromSapporo: { zh: '怎么去（多从札幌出发）', en: 'Getting there (mostly from Sapporo)', ja: 'アクセス（主に札幌から）' },
  accessTime: { zh: '时间', en: 'Time', ja: '所要時間' },
  accessFare: { zh: '费用', en: 'Fare', ja: '料金' },
  backToOverview: { zh: '北海道总览', en: 'Hokkaido at a glance', ja: '北海道ガイド' },
} satisfies Record<string, Record<Lang, string>>;

export type UiKey = keyof typeof ui;

export const seasonLabel: Record<Season, Record<Lang, string>> = {
  spring: { zh: '春', en: 'Spring', ja: '春' },
  summer: { zh: '夏', en: 'Summer', ja: '夏' },
  autumn: { zh: '秋', en: 'Autumn', ja: '秋' },
  winter: { zh: '冬', en: 'Winter', ja: '冬' },
};

export const langNames: Record<Lang, string> = { zh: '中文', en: 'EN', ja: '日本語' };

export function dayLabel(lang: Lang, day: number): string {
  return lang === 'zh' ? `第${day}天` : lang === 'ja' ? `${day}日目` : `Day ${day}`;
}

export function translate(lang: Lang, key: UiKey): string {
  return ui[key][lang];
}
