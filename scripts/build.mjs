// 按 GitHub 星标列表生成主页树形索引：README.md + assets/tree/*.svg（浅色 / 深色各一套）。
// 用法：node scripts/build.mjs [--note <Obsidian 笔记路径>]
// 依赖本机 gh 登录。列表名「领域·主题」拆成两级；「我的仓库」「作品集特供」不参与分组。
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OWNER = 'Ubik42';
const SKIP_LISTS = new Set(['我的仓库', '作品集特供']);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets', 'tree');
const RAW = `https://raw.githubusercontent.com/${OWNER}/${OWNER}/main/assets/tree`;
const DOMAIN_ORDER = ['3D', 'CS', 'Text', 'Music', 'PC'];
const DOMAIN_COLOR = { '3D': '#7c5cff', CS: '#0ea5e9', Text: '#f59e0b', Music: '#ec4899', PC: '#10b981' };
const FALLBACK_COLOR = '#64748b';

// ---------- 数据 ----------
function gql(query, vars = {}) {
  const args = ['api', 'graphql', '-f', `query=${query}`];
  for (const [k, v] of Object.entries(vars)) args.push('-F', `${k}=${v}`);
  return JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 << 20 })).data;
}

function fetchLists() {
  const q = `query($after:String){ viewer { lists(first:20, after:$after){ pageInfo{hasNextPage endCursor} nodes { name description isPrivate
    items(first:100){ nodes { ... on Repository { name nameWithOwner url description isPrivate isFork stargazerCount
      owner{login} primaryLanguage{name color} } } } } } } }`;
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
  return [...domains.entries()].sort((a, b) => domainRank(a[0]) - domainRank(b[0]) || a[0].localeCompare(b[0], 'zh'));
}

// ---------- SVG ----------
const W = 880;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const textWidth = (s, size) => [...s].reduce((w, c) => w + (/[\u2e80-\uffff]/.test(c) ? size : size * 0.56), 0);
function clip(s, size, max) {
  if (textWidth(s, size) <= max) return s;
  let out = '';
  for (const c of s) {
    if (textWidth(out + c + '…', size) > max) break;
    out += c;
  }
  return out + '…';
}

const THEMES = {
  light: { fg: '#0f172a', muted: '#64748b', line: '#cbd5e1', chip: '#f1f5f9', card: '#ffffff', cardLine: '#e2e8f0' },
  dark: { fg: '#e6edf3', muted: '#8b949e', line: '#30363d', chip: '#161b22', card: '#0d1117', cardLine: '#30363d' },
};
const FONT = `'Segoe UI Variable Text','Segoe UI',-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei','Noto Sans SC',sans-serif`;
const MONO = `ui-monospace,'SF Mono','Cascadia Code',Consolas,monospace`;

function svg(theme, h, delay, body) {
  const c = THEMES[theme];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">
<style>
.r{opacity:0;animation:in .6s cubic-bezier(.2,.7,.2,1) ${delay}ms forwards}
@keyframes in{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
.g{stroke:${c.line};stroke-width:1.5;fill:none;stroke-linecap:round}
.p{animation:pulse 2.4s ease-in-out ${delay + 600}ms infinite;transform-box:fill-box;transform-origin:center}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.7)}}
text{font-family:${FONT}}
</style>
${body(c)}
</svg>
`;
}

const GUIDE = 26; // 每级缩进
const guides = (prefix, h) =>
  prefix
    .map((cont, i) => (cont ? `<line class="g" x1="${18 + i * GUIDE}" y1="0" x2="${18 + i * GUIDE}" y2="${h}"/>` : ''))
    .join('');
const elbow = (depth, last, h) => {
  const x = 18 + depth * GUIDE;
  return `<path class="g" d="M${x} 0V${last ? h / 2 : h}M${x} ${h / 2}h14"/>`;
};

function domainRow(name, count, delay, theme) {
  const h = 52;
  const color = DOMAIN_COLOR[name] ?? FALLBACK_COLOR;
  const label = name;
  const pillW = textWidth(label, 17) + 56;
  return svg(theme, h, delay, (c) => `<defs><linearGradient id="d" x1="0" x2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".55"/></linearGradient></defs>
<g class="r"><rect x="4" y="10" rx="16" width="${pillW}" height="32" fill="url(#d)"/>
<circle class="p" cx="24" cy="26" r="4.5" fill="#fff"/>
<text x="38" y="32" font-size="17" font-weight="700" fill="#fff">${esc(label)}</text>
<text x="${pillW + 16}" y="31" font-size="13" fill="${c.muted}">${count} 个仓库</text>
<line x1="${pillW + 90}" y1="26" x2="${W - 8}" y2="26" stroke="${c.cardLine}" stroke-dasharray="2 6" stroke-linecap="round"/></g>
${'' /* 领域行下方接竖线 */}<line class="g" x1="18" y1="42" x2="18" y2="${h}"/>`);
}

function topicRow(topic, color, last, delay, theme) {
  const h = 38;
  return svg(theme, h, delay, (c) => `<g class="r">${elbow(0, last, h)}
<rect x="38" y="9" rx="10" width="${textWidth(topic, 14) + 24}" height="20" fill="${color}22"/>
<text x="50" y="24" font-size="14" font-weight="600" fill="${color}">${esc(topic)}</text>
<line class="g" x1="${18 + GUIDE}" y1="29" x2="${18 + GUIDE}" y2="${h}"/></g>`);
}

function repoRow(repo, prefix, last, color, delay, theme) {
  const h = 46;
  const depth = prefix.length;
  const x = 18 + depth * GUIDE + 20;
  const lang = repo.primaryLanguage;
  const right = W - 12;
  const langW = lang ? textWidth(lang.name, 12) + 22 : 0;
  const starW = repo.stargazerCount ? textWidth(String(repo.stargazerCount), 12) + 30 : 0;
  const nameSize = 15;
  const name = repo.name;
  const nameW = textWidth(name, nameSize) * 1.05;
  const descMax = right - langW - starW - (x + 14 + nameW + 16) - 12;
  const desc = clip(repo.description ?? '', 13, Math.max(0, descMax));
  return svg(theme, h, delay, (c) => `${guides(prefix, h)}<g class="r">${elbow(depth, last, h)}
<rect x="${x - 4}" y="6" rx="10" width="${right - x + 4}" height="${h - 12}" fill="${c.card}" stroke="${c.cardLine}"/>
<rect x="${x - 4}" y="6" rx="2" width="3" height="${h - 12}" fill="${color}"/>
<text x="${x + 12}" y="${h / 2 + 5}" font-size="${nameSize}" font-weight="650" fill="${c.fg}" font-family="${MONO}">${esc(name)}</text>
<text x="${x + 12 + nameW + 14}" y="${h / 2 + 4.5}" font-size="13" fill="${c.muted}">${esc(desc)}</text>
${starW ? `<text x="${right - langW - 12}" y="${h / 2 + 4.5}" font-size="12" fill="${c.muted}" text-anchor="end">★ ${repo.stargazerCount}</text>` : ''}
${lang ? `<circle class="p" cx="${right - langW + 6}" cy="${h / 2}" r="4.5" fill="${lang.color ?? FALLBACK_COLOR}"/><text x="${right - langW + 15}" y="${h / 2 + 4.5}" font-size="12" fill="${c.muted}">${esc(lang.name)}</text>` : ''}</g>`);
}

// ---------- README ----------
function buildReadme(domains) {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const rows = [];
  let n = 0;
  const emit = (file, render, href, alt) => {
    const delay = Math.min(n++ * 70, 2400);
    for (const theme of ['light', 'dark']) writeFileSync(join(OUT, `${file}-${theme}.svg`), render(delay, theme));
    const pic = `<picture><source media="(prefers-color-scheme: dark)" srcset="${RAW}/${file}-dark.svg"><img src="${RAW}/${file}-light.svg" alt="${esc(alt)}" align="top" width="${W}"></picture>`;
    rows.push(href ? `<a href="${href}">${pic}</a>` : pic);
  };
  domains.forEach(([domain, topics], di) => {
    const color = DOMAIN_COLOR[domain] ?? FALLBACK_COLOR;
    const count = new Set(topics.flatMap((t) => t.items.map((r) => r.name))).size;
    emit(`${di}`, (d, th) => domainRow(domain, count, d, th), null, domain);
    topics.forEach((t, ti) => {
      const lastTopic = ti === topics.length - 1;
      const label = t.topic || domain;
      emit(`${di}-${ti}`, (d, th) => topicRow(label, color, lastTopic, d, th), null, label);
      t.items.forEach((r, ri) => {
        emit(`${di}-${ti}-${ri}`, (d, th) => repoRow(r, [!lastTopic], ri === t.items.length - 1, color, d, th), r.url, `${r.name} — ${r.description ?? ''}`);
      });
    });
  });
  const readme = `<!-- 由 scripts/build.mjs 按星标列表生成，不要手改 -->\n<p>\n${rows.join('\n')}\n</p>\n`;
  writeFileSync(join(ROOT, 'README.md'), readme);
  return n;
}

// ---------- Obsidian 笔记 ----------
function buildNote(lists, path) {
  const domains = group(lists, () => true);
  const lines = [];
  const mine = lists.find((l) => l.name === '我的仓库');
  const special = lists.filter((l) => SKIP_LISTS.has(l.name));
  lines.push('# 收藏列表', '', `GitHub 账号 ${OWNER} 的星标列表（Lists），共 ${lists.length} 个。列表名「领域·主题」按领域分组；自己的仓库全部在「我的仓库」，并至少再归入一个主题列表。个人主页 README 由 \`D:\\Work\\_tools\\Ubik42\\scripts\\build.mjs\` 按这些列表生成。`, '');
  for (const [domain, topics] of domains) {
    lines.push(`## ${domain}`, '');
    for (const t of topics) {
      lines.push(`- **${t.topic || domain}**（${t.items.length}）`);
      for (const r of t.items) {
        const own = r.owner.login === OWNER;
        const tag = own ? (r.isPrivate ? ' 〔自己·私有〕' : ' 〔自己〕') : '';
        lines.push(`  - [${r.nameWithOwner}](${r.url})${tag}${r.description ? '：' + r.description.replace(/\s+/g, ' ').trim() : ''}`);
      }
    }
    lines.push('');
  }
  lines.push('## 特殊列表', '');
  for (const l of special) {
    lines.push(`- **${l.name}**（${l.items.length}）${l.description ? '：' + l.description : ''}`);
    for (const r of l.items) lines.push(`  - [${r.nameWithOwner}](${r.url})${r.isPrivate ? ' 〔私有〕' : ''}`);
  }
  lines.push('');
  // 只替换笔记中「# 收藏列表」（旧名「# 仓库列表」）及其后的内容，保留前面的属性与其他记录
  const old = existsSync(path) ? readFileSync(path, 'utf8') : '';
  const m = /^# (收藏列表|仓库列表)[ \t]*\r?$/m.exec(old);
  const head = m ? old.slice(0, m.index) : old ? old.replace(/\s*$/, '\n\n') : '';
  writeFileSync(path, head + lines.join('\n'));
  return mine?.items.length ?? 0;
}

// ---------- main ----------
const lists = fetchLists();
const own = (r) => r.owner.login === OWNER && !r.isPrivate && !r.isFork && r.name !== OWNER;
const rows = buildReadme(group(lists, own));
console.log(`README：${rows} 行`);
const noteAt = process.argv.indexOf('--note');
if (noteAt > 0) console.log(`笔记：我的仓库 ${buildNote(lists, process.argv[noteAt + 1])} 个`);
