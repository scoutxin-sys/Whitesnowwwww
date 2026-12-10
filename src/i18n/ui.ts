import type { Lang, Season } from '../types/route';

const ui = {
  appTitle: { zh: '北海道行程手册', en: 'Hokkaido Trip Guide', ja: '北海道旅のしおり' },
  appSubtitle: {
    zh: '离线也能看的旅行行程',
    en: 'Day-trip plans that work offline',
    ja: 'オフラインでも見られる旅程',
  },
  all: { zh: '全部', en: 'All', ja: 'すべて' },
  noRoutes: { zh: '这个季节暂时还没有行程', en: 'No trips for this season yet', ja: 'この季節の旅程はまだありません' },
  back: { zh: '返回', en: 'Back', ja: '戻る' },
  notFound: { zh: '找不到这条行程', en: 'Trip not found', ja: '旅程が見つかりません' },
  backHome: { zh: '回到首页', en: 'Back to home', ja: 'トップへ戻る' },
  checkedAt: { zh: '核对日期', en: 'Last checked', ja: '確認日' },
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
  totalFare: { zh: '单程合计约', en: 'One-way total approx.', ja: '片道合計 約' },

  openingHours: { zh: '开放时间', en: 'Hours', ja: '開園時間' },
  ticket: { zh: '门票', en: 'Admission', ja: '入園料' },
  highlights: { zh: '看点', en: 'Highlights', ja: '見どころ' },
  limitedEvents: { zh: '限定活动', en: 'Seasonal Events', ja: '期間限定イベント' },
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
} satisfies Record<string, Record<Lang, string>>;

export type UiKey = keyof typeof ui;

export const seasonLabel: Record<Season, Record<Lang, string>> = {
  spring: { zh: '春', en: 'Spring', ja: '春' },
  summer: { zh: '夏', en: 'Summer', ja: '夏' },
  autumn: { zh: '秋', en: 'Autumn', ja: '秋' },
  winter: { zh: '冬', en: 'Winter', ja: '冬' },
};

export const langNames: Record<Lang, string> = { zh: '中文', en: 'EN', ja: '日本語' };

export function translate(lang: Lang, key: UiKey): string {
  return ui[key][lang];
}
