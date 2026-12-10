/** 界面与内容支持的语言 */
export type Lang = 'zh' | 'en' | 'ja';

/** 三语文本：每个需要显示的文字字段都写三种语言 */
export type LText = Record<Lang, string>;

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

/** 区域：首页按区域分组，如 札幌 / 小樽 / 旭川 */
export interface Region {
  id: string; // 如 "sapporo"
  name: LText;
  order: number; // 首页显示顺序，越小越靠前
}

export interface TimelineItem {
  day?: number; // 多日行程：第几天（从 1 开始），一日游可省略
  time: string; // "08:00"
  title: LText;
  note?: LText;
}

/** 一种完整的去法（如 JR+巴士、高速巴士、观光巴士、自驾） */
export interface TransportOption {
  id: string;
  icon?: string;
  name: LText;
  summary: LText;
  totalTime: LText; // 单程总时长
  totalFare: LText; // 单程总费用
  pros: LText[];
  cons: LText[];
  legs: TransportLeg[];
  note?: LText;
  usedInTimeline?: boolean; // 时间表采用的就是这种去法
}

export interface TransportLeg {
  from: LText;
  to: LText;
  mode: LText; // 方式：JR特急 / 路线巴士 ...
  duration: LText; // 时长
  fare: LText; // 费用
  boardingPoint: LText; // 上车地点
  note?: LText;
}

/** 小故事：标题 + 正文 */
export interface Story {
  title: LText;
  body: LText;
}

/** 景点内的展馆 / 区域解说 */
export interface Exhibit {
  icon?: string; // 一个 emoji
  name: LText;
  description: LText; // 解说
  story?: Story; // 相关小故事
  tip?: LText; // 观看小贴士
}

export interface Spot {
  area?: LText; // 合集型行程里用来按区域分组
  name: LText;
  openingHours: LText;
  ticket: LText;
  highlights: LText[];
  note?: LText;
  stories?: Story[]; // 景点整体的背景故事
  exhibits?: Exhibit[]; // 分馆解说
}

export interface LimitedEvent {
  name: LText;
  period: LText;
  description: LText;
  note?: LText;
}

export interface FoodCultureItem {
  kind: 'food' | 'culture';
  name: LText;
  description: LText;
  where?: LText;
  price?: LText;
}

export interface Tip {
  level: 'info' | 'warning';
  text: LText;
}

export interface Source {
  title: string; // 来源标题保留原文
  url: string;
  checkedAt: string; // YYYY-MM-DD
}

export interface Route {
  id: string;
  title: LText;
  region: Region;
  seasons: Season[];
  summary: LText;
  duration: LText; // 如 "一日游"
  emoji?: string;
  checkedAt: string; // 整条行程的核对日期
  timeline: TimelineItem[];
  transportOptions: TransportOption[];
  spots: Spot[];
  limitedEvents: LimitedEvent[];
  foodCulture: FoodCultureItem[];
  tips: Tip[];
  sources: Source[];
}
