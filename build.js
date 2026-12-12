import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { works } from './site/works.js';
import { chapters } from './site/chapters.js';

const profile = JSON.parse(readFileSync('site/profile.json', 'utf8'));
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const origin = 'https://chinaduanyun.github.io/eric-site/';
const tracker = process.env.VITE_TRACKER_URL || '';

function render(en) {
  const t = (zh, english) => (en ? english : zh);
  const local = (pair) => escape(t(...pair));
  const lang = t('zh-CN', 'en');
  const title = t('葛铠诚 Eric Ge · 心理学、产品设计与 AI', 'Eric Ge · Psychology, Product Design & AI');
  const intro = t(
    '我研究人如何思考，也亲手构建他们使用的产品。',
    'I study how people think. I build what they use.',
  );
  const nav = {
    'vibe-coding': t('项目实践', 'Work'),
    career: t('心理与经历', 'Experience'),
    awards: t('奖项荣誉', 'Recognition'),
    'ai-tools': t('AI 工具', 'Toolkit'),
    contact: t('联系', 'Contact'),
  };
  const heading = (id, caption) =>
    `<div class="rule"><h2>${nav[id]}</h2><span class="meta">${caption}</span></div>`;
  function row(date, item, open = false) {
    return `<details ${open ? 'open' : ''}><summary><span class="meta">${date}</span><span>${local(item.title)}</span></summary><p>${local(item.body)}</p></details>`;
  }
  const groups = [
    [t('研究与分析', 'Research'), ['R', 'RStudio', 'Python', 'SPSS', 'Obsidian']],
    [t('原型与实验', 'Prototyping'), ['Figma', 'Axure', 'Coze', 'Google AI Studio']],
    [t('开发与协作', 'Development'), ['Claude Code', 'VS Code', 'Cursor', 'GitHub Copilot']],
  ];
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${intro}">
<link rel="canonical" href="${origin}${en ? 'en.html' : ''}">
<link rel="alternate" hreflang="zh-CN" href="${origin}"><link rel="alternate" hreflang="en" href="${origin}en.html">
<meta property="og:title" content="${title}"><meta property="og:description" content="${intro}">
<meta property="og:image" content="${origin}media/eric-1560.webp">
<link rel="icon" href="media/mark.webp"><link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="perception.css">
<link rel="stylesheet" href="edition.css">
<script defer src="edition.js"></script>
<script defer src="perception.js"></script>
<script defer src="app.js" data-tracker="${escape(tracker)}"></script>
</head><body id="home">
<a class="skip" href="#vibe-coding">${t('跳至作品', 'Skip to work')}</a>
<header><a class="brand" href="#home">Eric Ge<i> / 葛铠诚</i></a>
<button id="toggle" aria-expanded="false" aria-controls="nav">${t('目录', 'Menu')} ＋</button>
<nav id="nav">${Object.entries(nav)
    .map(([id, label]) => `<a href="#${id}">${label}</a>`)
    .join('')}</nav>
<a id="locale" lang="${t('en', 'zh-CN')}" href="${t('en', 'index')}.html">${t('EN', '中文')}</a></header>
<main>
<section id="jacket" aria-label="${t('封面', 'Cover')}">
  <div class="mast meta"><span>PSYCHOLOGY / DESIGN / AI</span><span>VOL. 04　—　2026</span></div>
  <div id="print">
    <img class="landscape" width="1280" height="720" src="media/land.webp" alt="" fetchpriority="high">
    <h1><span>Eric</span> <i>Ge</i></h1>
    <img class="cutout" width="740" height="2090" src="media/front.webp" fetchpriority="high" alt="${t('葛铠诚的油画风肖像', 'Painted portrait of Eric Ge')}">
    <p class="byline">葛铠诚</p>
    <button id="focus-mode" hidden aria-pressed="false" data-alt="${t('返回封面', 'Back to cover')}">${t('翻到扉页', 'Turn the page')} ↗</button>
    <template id="verso"><img class="reverse" src="media/eric-1560.webp" srcset="media/eric-760.webp 760w, media/eric-1560.webp 1560w" sizes="90vw" alt="${t('葛铠诚倚在石栏旁', 'Eric by a stone railing')}"></template>
  </div>
  <div class="strap"><p class="intro">${t('我研究人如何思考，<wbr>也亲手构建他们使用的产品。', 'I study how people think. <wbr>I build what they use.')}</p>
  <a class="link" href="#vibe-coding">${t('探索作品', 'Explore my work')}　↓</a></div>
</section>
${works(t)}
<section id="career" class="records">${heading('career', '2023 — ' + t('至今', 'PRESENT'))}
${profile.experience
  .toSorted((a, b) => b.from.localeCompare(a.from))
  .map((item) => row(`${item.from} — ${item.to || t('至今', 'Now')}`, item))
  .join('')}
</section>
<section id="awards" class="records">${heading('awards', 'RECOGNITION / 08')}
${profile.awards.map((a, i) => row(`${a.time} · ${local(a.level)}`, a, i === 0)).join('')}
</section>
<section id="ai-tools">${heading('ai-tools', 'WORKING SET / 13')}
<div class="tools">${groups
    .map(
      ([label, names]) =>
        `<details><summary>${label}</summary>${names
          .map((name) => {
            const tool = profile.tools.find((tool) => tool.name === name);
            return `<p><a href="${escape(tool.url)}">${name} ↗</a><br>${local(tool.body)}</p>`;
          })
          .join('')}</details>`,
    )
    .join('')}</div></section>
</main>
<footer id="contact" class="bleed"><p class="meta">${t('联系我', 'CONTACT')}　/　ERIC GE</p>
<section class="farewell">
  <p>${t('比起预测未来，<br>我更喜欢亲手做出它的一小部分。', 'Rather than predict the future,<br>I’d like to build a small part of it.')}</p>
  <img src="media/end.webp" width="780" height="727" loading="lazy" alt="${t('微笑的葛铠诚', 'Eric smiling')}">
  <button id="copy" hidden data-done="${t('邮箱已复制', 'Email copied')}" data-manual="${t('请手动复制下方邮箱', 'Select and copy the address below')}"><i>Let’s talk.</i><span>${t('复制邮箱', 'Copy email')}　↗</span></button>
  <a href="mailto:hz_eric@qq.com" class="send">hz_eric@qq.com ↗</a><small role="status"></small>
</section>
<div><a href="tel:+8613306525599">+86 13306525599</a><span>${t('微信', 'WeChat')}：wehadaday</span><a href="https://github.com/Chinaduanyun">GitHub ↗</a><a href="#home">${t('回到顶部', 'Back to top')} ↑</a></div></footer>
<dialog aria-label="${t('项目图集', 'Project gallery')}"><div class="bar"><button id="prev" aria-label="${t('上一张', 'Previous')}">←</button><output></output><button id="next" aria-label="${t('下一张', 'Next')}">→</button><button id="close">${t('关闭', 'Close')} ×</button></div>${chapters(t)}<section class="spread"><aside></aside><section><div id="frame"></div><p id="caption" aria-live="polite"></p></section></section><button id="next-work">${t('下一件作品', 'Next work')}　→</button></dialog>
</body></html>`;
}
mkdirSync('dist', { recursive: true });
for (const asset of [
  'style.css',
  'perception.css',
  'app.js',
  'perception.js',
  'edition.js',
  'edition.css',
  'media',
])
  cpSync(`site/${asset}`, `dist/${asset}`, { recursive: true });
for (const en of [false, true]) writeFileSync(`dist/${en ? 'en' : 'index'}.html`, render(en));
