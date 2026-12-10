# whitesnowww · 

手机优先的北海道旅行行程 PWA（Vite + React + TypeScript），支持中文 / English / 日本語，可离线查看、可添加到主屏幕。

网址（开启 GitHub Pages 后）：https://scoutxin-sys.github.io/white_snowwwww/

## 添加一条行程

1. 复制 `data/routes/sapporo-asahiyama-winter.json`，改名（如 `otaru-winter.json`）。
2. 修改内容：`id` 用小写字母和连字符；所有文字字段都写 `zh` / `en` / `ja` 三种语言。
3. 运行 `npm run check-data` 检查有没有漏填。
4. 推送到 `main` 分支后网站会自动更新。

## 整理原则

- 按**区域**整理：每条行程都要写 `region`，现有区域是札幌（order 1）、小樽（2）、旭川（3）。
- 景点尽量附上背景故事（`stories`）和分馆解说（`exhibits`），交通给出多种去法（`transportOptions`）。
- 票价、时间都写清来源和核对日期，查不到的写「以官网为准」，不要猜。

## 数据字段

| 字段 | 说明 |
|---|---|
| `title` / `summary` / `duration` | 标题、简介、时长（三语） |
| `region` | 区域：`id`（如 `sapporo`）、`name`（三语）、`order`（首页排序）。首页按区域分组，同一区域的行程要用相同的 `id`、`name`、`order` |
| `seasons` | `spring` / `summer` / `autumn` / `winter`，可多选 |
| `timeline` | 时间表：`day`（多日行程写第几天，可省略）、`time`（HH:MM）、`title`、`note` |
| `transportOptions` | 多种去法：`name`、`summary`、`totalTime`、`totalFare`、`pros`、`cons`、`usedInTimeline`（时间表采用的方案）、`legs`（交通分段：`from`、`to`、`mode` 方式、`duration` 时长、`fare` 费用、`boardingPoint` 上车地点、`note`） |
| `spots` | 景点：`name`、`openingHours`、`ticket`、`highlights`（看点列表）、`note`、`stories`（背后的故事）、`exhibits`（展馆解说：`icon`、`name`、`description`、`story` 小故事、`tip` 观看小贴士） |
| `limitedEvents` | 限定活动：`name`、`period`、`description`、`note` |
| `foodCulture` | 美食人文：`kind`（`food`/`culture`）、`name`、`description`、`where`、`price` |
| `tips` | 注意事项：`level`（`warning`/`info`）、`text` |
| `sources` | 来源：`title`、`url`、`checkedAt`（YYYY-MM-DD） |
| `checkedAt` | 整条行程的核对日期 |

完整类型见 `src/types/route.ts`。

## 开发

```bash
npm install
npm run dev        # 本地预览
npm run build      # 校验数据 + 类型检查 + 打包
npm run icons      # 由 public/icons/favicon.svg 重新生成图标
```
