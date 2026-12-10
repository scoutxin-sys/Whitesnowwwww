/** 界面与内容支持的语言 */
export type Lang = 'zh' | 'en' | 'ja';

/** 三语文本：每个需要显示的文字字段都写三种语言 */
export type LText = Record<Lang, string>;

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export interface TimelineItem {
  time: string; // "08:00"
  title: LText;
  note?: LText;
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

export interface Spot {
  name: LText;
  openingHours: LText;
  ticket: LText;
  highlights: LText[];
  note?: LText;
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
  seasons: Season[];
  summary: LText;
  duration: LText; // 如 "一日游"
  emoji?: string;
  checkedAt: string; // 整条行程的核对日期
  timeline: TimelineItem[];
  transport: TransportLeg[];
  spots: Spot[];
  limitedEvents: LimitedEvent[];
  foodCulture: FoodCultureItem[];
  tips: Tip[];
  sources: Source[];
}
