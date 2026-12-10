import type { Route } from '../types/route';

// 自动读取 data/routes/ 下的全部 JSON：新增文件即新增一条行程
const modules = import.meta.glob<Route>('/data/routes/*.json', { eager: true, import: 'default' });

export const routes: Route[] = Object.values(modules).sort((a, b) => a.id.localeCompare(b.id));

export function getRoute(id: string): Route | undefined {
  return routes.find((r) => r.id === id);
}
