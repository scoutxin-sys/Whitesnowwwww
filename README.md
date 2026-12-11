# whitesnowww · 

手机优先的北海道旅行行程 PWA（Vite + React + TypeScript），支持中文 / English / 日本語，可离线查看、可添加到主屏幕。

网址（开启 GitHub Pages 后）：https://scoutxin-sys.github.io/Whitesnowwwww/

## 添加一条行程

1. 复制 `data/routes/sapporo-asahiyama-winter.json`，改名（如 `otaru-winter.json`）。
2. 修改内容：`id` 用小写字母和连字符；所有文字字段都写 `zh` / `en` / `ja` 三种语言。
3. 运行 `npm run check-data` 检查有没有漏填。
4. 推送到 `main` 分支后网站会自动更新。

## 整理原则

- 按**区域**整理：每条行程都要写 `region`，现有区域是札幌（order 1）、小樽（2）、道南・函馆（`dounan`，3）、占冠・TOMAMU（4）、富良野・美瑛（5）、旭川（6）、道东（`doto`，7）、全北海道・滑雪场合集（8）、全北海道・温泉合集（`onsen`，9）。合集型行程（例如滑雪场、流冰合集）在景点里写 `area`，景点页会按区域分组显示。景点可以写 `fourSeasons`（春夏秋冬各一句），景点卡会显示「四季风景」。同一区域的所有行程 `order` 要一致。
- 景点尽量附上背景故事（`stories`）和分馆解说（`exhibits`），交通给出多种去法（`transportOptions`）。
- 票价、时间都写清来源和核对日期，查不到的写「以官网为准」，不要猜。

## 保持资料最新

票价、营业时间、活动日期每季都会变，靠三层机制保持同步：

1. **网站提示**：行程的 `checkedAt` 超过 30 天，首页卡片和详情页会显示「⚠️ 待复核」。
2. **每三天自动检查**（`.github/workflows/freshness.yml`，每月1、4、7…日）：`scripts/check-freshness.mjs` 找出超过 30 天没复核的行程/来源、打不开的链接，开一个「📋 资料需要复核」issue；全部更新后自动关闭。也可以在 Actions 页手动运行。
3. **每三天自动复核**：Claude 的定时任务每三天按来源重新上网核对，只改确认过的内容并更新 `checkedAt`，然后开 PR。**合并 PR 后网站才会更新**，不会自动合并。

本地检查：`node scripts/check-freshness.mjs`（加 `--no-links` 只看日期）。

## 数据字段

| 字段 | 说明 |
|---|---|
| `title` / `summary` / `duration` | 标题、简介、时长（三语） |
| `fourSeasons` | （景点，可选）`[{ season, text }]`，四季风景 |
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

## 北海道总览页

首页最上方的「北海道总览」读取 `data/overview.json`：整体介绍、优缺点与评价，以及「东南西北（道北・道央西部・道央・道东・道南）× 春夏秋冬」的风景、花草树木、飞禽走兽、历史故事、人文情调、当季美食。每个区域的 `routeIds` 链接到对应行程（校验脚本会检查行程是否存在）。这个文件也会和行程一起做新鲜度检查。

## 重点景点

总览页每个区域（北・西・中・东・南）下面列出重点景点，点开是详情页（`#/place/<id>`），数据在 `data/places.json`：介绍、看点、背后的故事、乡土美食（含由来与小故事）、从札幌出发的交通方式，以及相关行程链接。还可以写可选的 `history`（历史发展时间线：`period` + `text`）、`people`（名人故事：`name` + `body`）、`customs`（乡土风俗：`name` + `body`），页面会显示为「🏛️ 历史发展」「👤 名人故事」「🎎 乡土风俗」。`region` 要对应 `data/overview.json` 里的区域 id；校验脚本会检查三语、交通至少一种、行程链接是否存在。这个文件也包含在新鲜度检查里。

## 文化专题

首页和总览页都有「📚 文化专题」入口（`#/topics`、`#/topic/<id>`），数据在 `data/topics.json`：每个专题有 `sections`（`heading`、可选 `intro`、`items`），每个条目有 `name`、`body`、可选的 `when`（时期）和 `placeIds`（链接到重点景点）。现有专题：阿伊努文化入门、北海道节日日历、北海道遗产、北海道的酒与饮料、北海道拉面地图。校验脚本会检查三语和景点链接，这个文件也包含在新鲜度检查里。
