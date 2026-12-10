// 资料超过这个天数没有复核，就在页面上提示「可能已过期」
export const STALE_DAYS = 30;

export function daysSince(date: string, now = new Date()): number {
  const d = new Date(`${date}T00:00:00+09:00`);
  return Math.floor((now.getTime() - d.getTime()) / 86_400_000);
}

export const isStale = (date: string) => daysSince(date) > STALE_DAYS;
