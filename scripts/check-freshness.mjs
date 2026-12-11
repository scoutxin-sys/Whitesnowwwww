// 检查资料是否需要复核：
//  1. 行程或来源的 checkedAt 超过 STALE_DAYS 天
//  2. 来源链接打不开（404 等）
// 结果写到 stdout（Markdown），有问题时退出码为 1。
// 用法：node scripts/check-freshness.mjs [--no-links] [--out report.md]
import { readdir, readFile, writeFile } from 'node:fs/promises';

const STALE_DAYS = 30;
const args = process.argv.slice(2);
const checkLinks = !args.includes('--no-links');
const outIdx = args.indexOf('--out');
const outFile = outIdx >= 0 ? args[outIdx + 1] : null;

const dir = new URL('../data/routes/', import.meta.url);
const today = new Date();
const age = (d) => Math.floor((today - new Date(`${d}T00:00:00+09:00`)) / 86_400_000);

const files = (await readdir(dir)).filter((f) => f.endsWith('.json')).sort();
const staleRoutes = [];
const staleSources = [];
const urls = new Map(); // url -> [file, title]

// 行程文件 + 北海道总览（data/overview.json）
const docs = [];
for (const file of files) docs.push([file, JSON.parse(await readFile(new URL(file, dir), 'utf8'))]);
docs.push(['overview.json', JSON.parse(await readFile(new URL('../data/overview.json', import.meta.url), 'utf8'))]);
{
  // 重点景点：整个文件一个 checkedAt，各景点的来源分别检查
  const pd = JSON.parse(await readFile(new URL('../data/places.json', import.meta.url), 'utf8'));
  docs.push(['places.json', { checkedAt: pd.checkedAt, sources: pd.places.flatMap((p) => p.sources) }]);
  const td = JSON.parse(await readFile(new URL('../data/topics.json', import.meta.url), 'utf8'));
  docs.push(['topics.json', { checkedAt: td.checkedAt, sources: td.topics.flatMap((t) => t.sources) }]);
}

for (const [file, r] of docs) {
  if (age(r.checkedAt) > STALE_DAYS) staleRoutes.push(`- \`${file}\`：行程核对日期 ${r.checkedAt}（${age(r.checkedAt)} 天前）`);
  for (const s of r.sources ?? []) {
    if (age(s.checkedAt) > STALE_DAYS)
      staleSources.push(`- \`${file}\`：[${s.title}](${s.url}) — ${s.checkedAt}（${age(s.checkedAt)} 天前）`);
    if (!urls.has(s.url)) urls.set(s.url, [file, s.title]);
  }
}

async function probe(url) {
  const opts = { redirect: 'follow', signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'Mozilla/5.0 (link checker)' } };
  try {
    let res = await fetch(url, { ...opts, method: 'HEAD' });
    if (res.status === 405 || res.status === 403) res = await fetch(url, { ...opts, method: 'GET' });
    return res.status;
  } catch (e) {
    return e.name === 'TimeoutError' ? 'timeout' : e.cause?.code ?? e.message;
  }
}

const broken = [];
if (checkLinks) {
  const entries = [...urls];
  for (let i = 0; i < entries.length; i += 6) {
    await Promise.all(
      entries.slice(i, i + 6).map(async ([url, [file, title]]) => {
        const status = await probe(url);
        // 404/410 = 页面没了；其他错误（403、超时）很多是网站挡爬虫，只作参考
        if (status === 404 || status === 410) broken.push(`- \`${file}\`：[${title}](${url}) — **${status}**`);
        else if (typeof status !== 'number' || status >= 400)
          broken.push(`- \`${file}\`：[${title}](${url}) — ${status}（可能是网站拒绝自动访问，请手动确认）`);
      }),
    );
  }
}

const lines = [`资料新鲜度检查 · ${today.toISOString().slice(0, 10)}（超过 ${STALE_DAYS} 天算过期）`, ''];
const section = (title, list) => {
  lines.push(`### ${title}（${list.length}）`, '', ...(list.length ? list : ['- 无']), '');
};
section('需要复核的行程', staleRoutes);
section('需要复核的来源', staleSources);
if (checkLinks) section('打不开的链接', broken);

const report = lines.join('\n');
console.log(report);
if (outFile) await writeFile(outFile, report);
process.exitCode = staleRoutes.length || staleSources.length || broken.some((b) => b.includes('**')) ? 1 : 0;
