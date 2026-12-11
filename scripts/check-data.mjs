// 校验 data/routes/*.json：必填字段、三语是否齐全、日期格式
import { readdir, readFile } from 'node:fs/promises';

const dir = new URL('../data/routes/', import.meta.url);
const LANGS = ['zh', 'en', 'ja'];
const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const errors = [];

const isLText = (v) => v && typeof v === 'object' && LANGS.every((k) => typeof v[k] === 'string');

function lt(file, path, v, optional = false) {
  if (v === undefined && optional) return;
  if (!isLText(v)) return errors.push(`${file}: ${path} 必须是 {zh,en,ja} 三语文本`);
  for (const k of LANGS) if (!v[k].trim()) errors.push(`${file}: ${path}.${k} 为空`);
}

function arr(file, path, v, each) {
  if (!Array.isArray(v)) return errors.push(`${file}: ${path} 必须是数组`);
  v.forEach((item, i) => each(item, `${path}[${i}]`));
}

const files = (await readdir(dir)).filter((f) => f.endsWith('.json'));
const ids = new Set();
let placeCount = 0;
const allPlaceIds = new Set();
let topicCount = 0;

for (const file of files) {
  let r;
  try {
    r = JSON.parse(await readFile(new URL(file, dir), 'utf8'));
  } catch (e) {
    errors.push(`${file}: JSON 格式错误 — ${e.message}`);
    continue;
  }
  if (typeof r.id !== 'string' || !/^[a-z0-9-]+$/.test(r.id)) errors.push(`${file}: id 只能用小写字母、数字和连字符`);
  if (ids.has(r.id)) errors.push(`${file}: id "${r.id}" 重复`);
  ids.add(r.id);
  lt(file, 'title', r.title);
  if (!r.region || !/^[a-z0-9-]+$/.test(r.region.id ?? '') || typeof r.region.order !== 'number')
    errors.push(`${file}: region 需要 id（小写字母）、order（数字）和 name`);
  else lt(file, 'region.name', r.region.name);
  lt(file, 'summary', r.summary);
  lt(file, 'duration', r.duration);
  if (!Array.isArray(r.seasons) || !r.seasons.length || r.seasons.some((s) => !SEASONS.includes(s)))
    errors.push(`${file}: seasons 只能包含 ${SEASONS.join('/')}`);
  if (!DATE.test(r.checkedAt ?? '')) errors.push(`${file}: checkedAt 必须是 YYYY-MM-DD`);

  arr(file, 'timeline', r.timeline, (x, p) => {
    if (!/^\d{2}:\d{2}$/.test(x.time ?? '')) errors.push(`${file}: ${p}.time 必须是 HH:MM`);
    if (x.day !== undefined && !(Number.isInteger(x.day) && x.day >= 1)) errors.push(`${file}: ${p}.day 必须是从 1 开始的整数`);
    lt(file, `${p}.title`, x.title);
    lt(file, `${p}.note`, x.note, true);
  });
  const optIds = new Set();
  arr(file, 'transportOptions', r.transportOptions, (o, op) => {
    if (typeof o.id !== 'string' || !o.id) errors.push(`${file}: ${op}.id 不能为空`);
    if (optIds.has(o.id)) errors.push(`${file}: ${op}.id "${o.id}" 重复`);
    optIds.add(o.id);
    for (const k of ['name', 'summary', 'totalTime', 'totalFare']) lt(file, `${op}.${k}`, o[k]);
    lt(file, `${op}.note`, o.note, true);
    arr(file, `${op}.pros`, o.pros, (x, p) => lt(file, p, x));
    arr(file, `${op}.cons`, o.cons, (x, p) => lt(file, p, x));
    arr(file, `${op}.legs`, o.legs, (x, p) => {
      for (const k of ['from', 'to', 'mode', 'duration', 'fare', 'boardingPoint']) lt(file, `${p}.${k}`, x[k]);
      lt(file, `${p}.note`, x.note, true);
    });
  });
  if (Array.isArray(r.transportOptions) && r.transportOptions.filter((o) => o.usedInTimeline).length > 1)
    errors.push(`${file}: 只能有一种交通方案标记 usedInTimeline`);
  arr(file, 'spots', r.spots, (x, p) => {
    for (const k of ['name', 'openingHours', 'ticket']) lt(file, `${p}.${k}`, x[k]);
    arr(file, `${p}.highlights`, x.highlights, (h, hp) => lt(file, hp, h));
    lt(file, `${p}.note`, x.note, true);
    lt(file, `${p}.area`, x.area, true);
    if (x.fourSeasons !== undefined)
      arr(file, `${p}.fourSeasons`, x.fourSeasons, (fs, fp) => {
        if (!SEASONS.includes(fs.season)) errors.push(`${file}: ${fp}.season 必须是 ${SEASONS.join('/')}`);
        lt(file, `${fp}.text`, fs.text);
      });
    const story = (st, sp) => {
      lt(file, `${sp}.title`, st.title);
      lt(file, `${sp}.body`, st.body);
    };
    if (x.stories !== undefined) arr(file, `${p}.stories`, x.stories, story);
    if (x.exhibits !== undefined)
      arr(file, `${p}.exhibits`, x.exhibits, (e, ep) => {
        lt(file, `${ep}.name`, e.name);
        lt(file, `${ep}.description`, e.description);
        lt(file, `${ep}.tip`, e.tip, true);
        if (e.story !== undefined) story(e.story, `${ep}.story`);
      });
  });
  arr(file, 'limitedEvents', r.limitedEvents, (x, p) => {
    for (const k of ['name', 'period', 'description']) lt(file, `${p}.${k}`, x[k]);
    lt(file, `${p}.note`, x.note, true);
  });
  arr(file, 'foodCulture', r.foodCulture, (x, p) => {
    if (!['food', 'culture'].includes(x.kind)) errors.push(`${file}: ${p}.kind 必须是 food 或 culture`);
    lt(file, `${p}.name`, x.name);
    lt(file, `${p}.description`, x.description);
    lt(file, `${p}.where`, x.where, true);
    lt(file, `${p}.price`, x.price, true);
  });
  arr(file, 'tips', r.tips, (x, p) => {
    if (!['info', 'warning'].includes(x.level)) errors.push(`${file}: ${p}.level 必须是 info 或 warning`);
    lt(file, `${p}.text`, x.text);
  });
  arr(file, 'sources', r.sources, (x, p) => {
    if (!x.title) errors.push(`${file}: ${p}.title 为空`);
    if (!/^https?:\/\//.test(x.url ?? '')) errors.push(`${file}: ${p}.url 不是有效链接`);
    if (!DATE.test(x.checkedAt ?? '')) errors.push(`${file}: ${p}.checkedAt 必须是 YYYY-MM-DD`);
  });
}

// 北海道总览 data/overview.json
{
  const f = 'overview.json';
  let o;
  try {
    o = JSON.parse(await readFile(new URL('../data/overview.json', import.meta.url), 'utf8'));
  } catch (e) {
    errors.push(`${f}: 读取或 JSON 格式错误 — ${e.message}`);
  }
  if (o) {
    const CATS = ['scenery', 'flora', 'fauna', 'history', 'culture', 'food'];
    for (const k of ['title', 'lead', 'verdict']) lt(f, k, o[k]);
    if (!DATE.test(o.checkedAt ?? '')) errors.push(`${f}: checkedAt 必须是 YYYY-MM-DD`);
    for (const k of ['intro', 'pros', 'cons']) arr(f, k, o[k], (x, p) => lt(f, p, x));
    for (const c of CATS) lt(f, `categories.${c}`, o.categories?.[c]);
    arr(f, 'regions', o.regions, (g, gp) => {
      if (!['N', 'S', 'E', 'W', 'C'].includes(g.compass)) errors.push(`${f}: ${gp}.compass 必须是 N/S/E/W/C`);
      lt(f, `${gp}.name`, g.name);
      lt(f, `${gp}.short`, g.short);
      lt(f, `${gp}.summary`, g.summary);
      arr(f, `${gp}.routeIds`, g.routeIds, (id, ip) => {
        if (!ids.has(id)) errors.push(`${f}: ${ip} 指向不存在的行程 "${id}"`);
      });
      arr(f, `${gp}.seasons`, g.seasons, (s, sp) => {
        if (!SEASONS.includes(s.season)) errors.push(`${f}: ${sp}.season 不正确`);
        for (const c of CATS) lt(f, `${sp}.${c}`, s[c]);
      });
    });
    arr(f, 'sources', o.sources, (x, p) => {
      if (!/^https?:\/\//.test(x.url ?? '')) errors.push(`${f}: ${p}.url 不是有效链接`);
      if (!DATE.test(x.checkedAt ?? '')) errors.push(`${f}: ${p}.checkedAt 必须是 YYYY-MM-DD`);
    });
  }
}

// 重点景点 data/places.json
{
  const f = 'places.json';
  let d;
  try {
    d = JSON.parse(await readFile(new URL('../data/places.json', import.meta.url), 'utf8'));
  } catch (e) {
    errors.push(`${f}: 读取或 JSON 格式错误 — ${e.message}`);
  }
  if (d) {
    const regionIds = new Set();
    try {
      const o = JSON.parse(await readFile(new URL('../data/overview.json', import.meta.url), 'utf8'));
      for (const r of o.regions ?? []) regionIds.add(r.id);
    } catch {}
    if (!DATE.test(d.checkedAt ?? '')) errors.push(`${f}: checkedAt 必须是 YYYY-MM-DD`);
    const pids = new Set();
    arr(f, 'places', d.places, (p, pp) => {
      if (typeof p.id !== 'string' || !/^[a-z0-9-]+$/.test(p.id)) errors.push(`${f}: ${pp}.id 只能用小写字母、数字和连字符`);
      if (pids.has(p.id)) errors.push(`${f}: ${pp}.id "${p.id}" 重复`);
      pids.add(p.id);
      if (!regionIds.has(p.region)) errors.push(`${f}: ${pp}.region "${p.region}" 不是总览里的区域`);
      for (const k of ['name', 'summary', 'bestSeason']) lt(f, `${pp}.${k}`, p[k]);
      arr(f, `${pp}.highlights`, p.highlights, (x, xp) => lt(f, xp, x));
      arr(f, `${pp}.stories`, p.stories, (x, xp) => {
        lt(f, `${xp}.title`, x.title);
        lt(f, `${xp}.body`, x.body);
      });
      const named = (key, a, b) => {
        if (p[key] !== undefined)
          arr(f, `${pp}.${key}`, p[key], (x, xp) => {
            lt(f, `${xp}.${a}`, x[a]);
            lt(f, `${xp}.${b}`, x[b]);
          });
      };
      named('history', 'period', 'text');
      named('people', 'name', 'body');
      named('customs', 'name', 'body');
      arr(f, `${pp}.foods`, p.foods, (x, xp) => {
        for (const k of ['name', 'description', 'story']) lt(f, `${xp}.${k}`, x[k]);
      });
      arr(f, `${pp}.access`, p.access, (x, xp) => {
        for (const k of ['name', 'time', 'fare']) lt(f, `${xp}.${k}`, x[k]);
        lt(f, `${xp}.note`, x.note, true);
      });
      if (!p.access?.length) errors.push(`${f}: ${pp}.access 至少要有一种交通方式`);
      arr(f, `${pp}.routeIds`, p.routeIds, (id, ip) => {
        if (!ids.has(id)) errors.push(`${f}: ${ip} 指向不存在的行程 "${id}"`);
      });
      arr(f, `${pp}.sources`, p.sources, (x, xp) => {
        if (!/^https?:\/\//.test(x.url ?? '')) errors.push(`${f}: ${xp}.url 不是有效链接`);
        if (!DATE.test(x.checkedAt ?? '')) errors.push(`${f}: ${xp}.checkedAt 必须是 YYYY-MM-DD`);
      });
    });
    placeCount = pids.size;
    for (const id of pids) allPlaceIds.add(id);
  }
}

// 文化专题 data/topics.json
{
  const f = 'topics.json';
  let d;
  try {
    d = JSON.parse(await readFile(new URL('../data/topics.json', import.meta.url), 'utf8'));
  } catch (e) {
    errors.push(`${f}: 读取或 JSON 格式错误 — ${e.message}`);
  }
  if (d) {
    if (!DATE.test(d.checkedAt ?? '')) errors.push(`${f}: checkedAt 必须是 YYYY-MM-DD`);
    const tids = new Set();
    arr(f, 'topics', d.topics, (t, tp) => {
      if (typeof t.id !== 'string' || !/^[a-z0-9-]+$/.test(t.id)) errors.push(`${f}: ${tp}.id 只能用小写字母、数字和连字符`);
      if (tids.has(t.id)) errors.push(`${f}: ${tp}.id "${t.id}" 重复`);
      tids.add(t.id);
      for (const k of ['title', 'summary']) lt(f, `${tp}.${k}`, t[k]);
      arr(f, `${tp}.sections`, t.sections, (s, sp) => {
        lt(f, `${sp}.heading`, s.heading);
        lt(f, `${sp}.intro`, s.intro, true);
        arr(f, `${sp}.items`, s.items, (x, xp) => {
          lt(f, `${xp}.name`, x.name);
          lt(f, `${xp}.body`, x.body);
          lt(f, `${xp}.when`, x.when, true);
          if (x.placeIds !== undefined)
            arr(f, `${xp}.placeIds`, x.placeIds, (id, ip) => {
              if (!allPlaceIds.has(id)) errors.push(`${f}: ${ip} 指向不存在的景点 "${id}"`);
            });
        });
      });
      arr(f, `${tp}.sources`, t.sources, (x, xp) => {
        if (!/^https?:\/\//.test(x.url ?? '')) errors.push(`${f}: ${xp}.url 不是有效链接`);
        if (!DATE.test(x.checkedAt ?? '')) errors.push(`${f}: ${xp}.checkedAt 必须是 YYYY-MM-DD`);
      });
    });
    topicCount = tids.size;
  }
}

if (errors.length) {
  console.error(`数据校验失败（${errors.length} 处）：\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`数据校验通过：${files.length} 条行程 + 北海道总览 + ${placeCount} 个重点景点 + ${topicCount} 个文化专题`);
