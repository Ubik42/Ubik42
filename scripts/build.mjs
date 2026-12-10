// 按 GitHub 星标列表生成主页索引 README.md（领域、主题、仓库三级标题，中文简介），可同时写 Obsidian 收藏列表笔记。
// 用法：node scripts/build.mjs [--note <Obsidian 笔记路径>]
// 依赖本机 gh 登录。列表名「领域·主题」拆成两级；「我的仓库」「作品集特供」不参与分组。
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OWNER = 'Ubik42';
const SKIP_LISTS = new Set(['我的仓库', '作品集特供']);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOMAIN_ORDER = ['3D', 'CS', 'Text', 'Music', 'PC'];

// ---------- 数据 ----------
function gql(query, vars = {}) {
  const args = ['api', 'graphql', '-f', `query=${query}`];
  for (const [k, v] of Object.entries(vars)) args.push('-F', `${k}=${v}`);
  return JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 << 20 })).data;
}

function fetchLists() {
  const q = `query($after:String){ viewer { lists(first:20, after:$after){ pageInfo{hasNextPage endCursor} nodes { name description isPrivate
    items(first:100){ nodes { ... on Repository { name nameWithOwner url description isPrivate isFork owner{login} } } } } } } }`;
  const lists = [];
  let after = null;
  do {
    const page = gql(q, after ? { after } : {}).viewer.lists;
    lists.push(...page.nodes);
    after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (after);
  return lists.map((l) => ({ ...l, items: l.items.nodes.filter(Boolean) }));
}

const splitName = (name) => {
  const i = name.indexOf('·');
  return i < 0 ? [name, ''] : [name.slice(0, i), name.slice(i + 1)];
};
const domainRank = (d) => (DOMAIN_ORDER.includes(d) ? DOMAIN_ORDER.indexOf(d) : DOMAIN_ORDER.length);

/** 领域 → 主题 → 条目，按固定领域顺序排列。 */
function group(lists, pick) {
  const domains = new Map();
  for (const l of lists) {
    if (SKIP_LISTS.has(l.name)) continue;
    const items = l.items.filter(pick);
    if (!items.length) continue;
    const [d, t] = splitName(l.name);
    if (!domains.has(d)) domains.set(d, []);
    domains.get(d).push({ topic: t, list: l, items });
  }
  for (const topics of domains.values()) topics.sort((x, y) => x.topic.localeCompare(y.topic, 'zh'));
  return [...domains.entries()].sort((a, b) => domainRank(a[0]) - domainRank(b[0]) || a[0].localeCompare(b[0], 'zh'));
}

// ---------- 文字 ----------
const ZH = JSON.parse(readFileSync(join(ROOT, 'data', 'desc-zh.json'), 'utf8'));
const missing = new Set();
const hasZh = (s) => (s.match(/[\u4e00-\u9fff]/g) ?? []).length >= 4;
/** 中文简介：优先取 data/desc-zh.json；原简介是「中文 | English」时取中文半句。 */
function zhDesc(r) {
  if (ZH[r.nameWithOwner]) return ZH[r.nameWithOwner];
  const d = (r.description ?? '').replace(/:[a-z0-9_+-]+:\s*/g, '').replace(/\s+/g, ' ').trim();
  const zh = d.split(/\s*[|｜]\s*/).find(hasZh);
  if (zh) return zh;
  if (d || r.owner.login === OWNER) missing.add(r.nameWithOwner);
  return d;
}
const mark = (r) => (r.owner.login === OWNER ? (r.isPrivate ? '🔒 ' : '🌐 ') : '');

const ownRank = (r) => (r.owner.login !== OWNER ? 2 : r.isPrivate ? 1 : 0);
/** 一个仓库一行：标记、链接、中文简介。列表内按自己公开、自己私有、其他排序（原顺序为次序）。 */
function repoLines(items, emoji) {
  return items
    .map((r, i) => [r, i])
    .sort((a, b) => ownRank(a[0]) - ownRank(b[0]) || a[1] - b[1])
    .flatMap(([r]) => {
      const d = zhDesc(r);
      return [`${emoji ? mark(r) : ''}[${r.name}](${r.url})${d ? '：' + d : ''}`, ''];
    });
}

/** 领域 ##、主题 ### 用标题，仓库为普通文本行。 */
function section(domains, { emoji, level = 2 }) {
  const h = (n) => '#'.repeat(level + n);
  const out = [];
  for (const [domain, topics] of domains) {
    out.push(`${h(0)} ${domain}`, '');
    for (const t of topics) {
      if (t.topic) out.push(`${h(1)} ${t.topic}`, '');
      out.push(...repoLines(t.items, emoji));
    }
  }
  return out;
}

// ---------- README ----------
function buildReadme(domains) {
  rmSync(join(ROOT, 'assets'), { recursive: true, force: true });
  const body = section(domains, { emoji: false });
  writeFileSync(join(ROOT, 'README.md'), `<!-- 由 scripts/build.mjs 按星标列表生成，不要手改 -->\n\n${body.join('\n').trimEnd()}\n`);
  return domains.reduce((n, [, ts]) => n + ts.reduce((m, t) => m + t.items.length, 0), 0);
}

// ---------- Obsidian 笔记 ----------
function buildNote(lists, path) {
  const domains = group(lists, () => true);
  const mine = lists.find((l) => l.name === '我的仓库');
  const special = lists.filter((l) => SKIP_LISTS.has(l.name));
  const lines = [
    '# 收藏列表',
    '',
    `GitHub 账号 ${OWNER} 的星标列表（Lists），共 ${lists.length} 个。列表名「领域·主题」按领域分组；自己的仓库全部在「我的仓库」，并至少再归入一个主题列表。🌐 为自己的公开仓库，🔒 为自己的私有仓库。个人主页 README 由 \`D:\\Work\\_tools\\Ubik42\\scripts\\build.mjs\` 按这些列表生成，中文简介取自工程的 \`data/desc-zh.json\`。`,
    '',
    ...section(domains, { emoji: true }),
    '## 特殊列表',
    '',
  ];
  for (const l of special) {
    lines.push(`### ${l.name}`, '');
    if (l.description) lines.push(l.description, '');
    lines.push(...repoLines(l.items, true));
  }
  // 只替换笔记中「# 收藏列表」（旧名「# 仓库列表」）及其后的内容，保留前面的属性与其他记录
  const old = existsSync(path) ? readFileSync(path, 'utf8') : '';
  const m = /^# (收藏列表|仓库列表)[ \t]*\r?$/m.exec(old);
  const head = m ? old.slice(0, m.index) : old ? old.replace(/\s*$/, '\n\n') : '';
  writeFileSync(path, head + lines.join('\n').trimEnd() + '\n');
  return mine?.items.length ?? 0;
}

// ---------- main ----------
const lists = fetchLists();
const own = (r) => r.owner.login === OWNER && !r.isPrivate && !r.isFork && r.name !== OWNER;
const rows = buildReadme(group(lists, own));
console.log(`README：${rows} 个仓库`);
const noteAt = process.argv.indexOf('--note');
if (noteAt > 0) console.log(`笔记：我的仓库 ${buildNote(lists, process.argv[noteAt + 1])} 个`);
if (missing.size) console.log(`缺少中文简介（补进 data/desc-zh.json）：\n  ${[...missing].join('\n  ')}`);
