export function works(t) {
  const github = 'https://github.com/Chinaduanyun/';
  const pages = 'https://chinaduanyun.github.io/';
  const link = (url, name) => `<a class="link" href="${url}">${name} ↗</a>`;
  function plate(id, title, extra = []) {
    const count = extra.length + 1;
    return `<a class="plate" href="media/${id}.webp" data-series="${[id, ...extra].join(' ')}">
      <img width="1320" height="743" loading="lazy" decoding="async" src="media/${id}.webp" alt="${title}">
      <span class="meta">${t('进入作品','Open case')}${count > 1 ? `　/　0${count}` : ''}　↗</span></a>`;
  }
  const lenses = [
    [
      t('研究', 'Research'),
      t('奇迹提问研究平台', 'Miracle Question platform'),
      t('一句「会好起来」还不够具体。', 'What does “better” look like?'),
      t(
        '在焦点解决短期治疗（SFBT）的研究中，我关注的是回答里那些看得见的细节。比如，把「我会轻松一点」追问到「明早睁开眼，我会先做什么」。',
        'In solution-focused brief therapy research, I focused on observable details. For instance, after “I’d feel lighter,” the next question might be “What would I do first tomorrow morning?”',
      ),
    ],
    [
      t('设计', 'Design'),
      t('奇境绘 · 图像生成工作流', 'Image composition workflow'),
      t('说不出来的时候，先拼一幅画。', 'When words fall short, start with a picture.'),
      t(
        '我把空白的回答框换成了画布。参与者先拖动图标，把想象中的一天摆出来，再用「奇境绘」生成场景。画面里有什么，先由参与者决定。',
        'I replaced a blank answer box with a canvas. Participants arrange icons before generating a scene, deciding what belongs in the picture themselves.',
      ),
    ],
    [
      t('开发', 'Engineering'),
      t('奇语述 · 对话工作流', 'Guided conversation workflow'),
      t('把追问写成一条条对话分支。', 'Turning follow-up questions into branches.'),
      t(
        '我用扣子搭建「奇语述」，把不同的追问编排进对话流程。研究者可以在同一个系统里创建实验、转写录音、记录结果。',
        'I built the conversational agent in Coze, arranging follow-up prompts into branches. Researchers can set up studies, transcribe audio and record results in one system.',
      ),
    ],
  ];
  const pipeline = [
    [
      'Ingest',
      t('读入资料', 'Read'),
      t(
        '先读懂新资料，再决定哪些页面要新建，哪些只需要补充。',
        'Read each source and plan which pages to create or update.',
      ),
    ],
    [
      'Lint',
      t('检查关联', 'Check'),
      t(
        '检查知识库的结构与链接，让维护工作不必从逐页翻查开始。',
        'Check the structure and links of the wiki without revisiting every page by hand.',
      ),
    ],
    [
      'Query',
      t('回到问题', 'Ask'),
      t(
        '用自己的话提问，通过语义搜索找到相关页面，再继续对话。',
        'Ask in plain language, find relevant pages through semantic search and continue the conversation.',
      ),
    ],
  ];
  return `<section id="vibe-coding" aria-labelledby="work-title">
    <div class="rule"><h2 id="work-title">${t('作品', 'Work')}</h2><button id="index-mode" hidden aria-pressed="false" class="meta">${t('切换为索引', 'Show index')}　☷</button></div>
    <div id="folio" hidden>${['Mindex', t('奇迹提问', 'Miracle Question'), t('一拍即租', 'Insta Rental'), t('选课通', 'Campus Info'), 'Mask Chess', t('旧站档案', 'Site archive')].map((name, i) => `<a href="#case-${i + 1}"><span class="meta">0${i + 1}</span>${name}<i>↘</i></a>`).join('')}<div id="proof" aria-hidden="true"></div></div>
    <article id="case-1" class="lead split">
      <div><p class="meta">01 / KNOWLEDGE SYSTEM　·　2026</p>
        <h3>Mindex</h3>
        <p class="dek">${t('收藏过的资料，下一次还能用上吗？', 'What happens after you save a document?')}</p>
        <p>${t('我在开发一个会持续整理资料的知识库。每加入一份新文件，模型就更新相关的 Wiki 页面，把新旧内容连起来。我负责全栈架构和下面三条处理流程。', 'I’m building a knowledge base that revises its own wiki as sources arrive. I designed the full stack and three pipelines that connect new material to existing pages.')}</p>
        <div class="pipeline">${pipeline.map(([key, label, text], i) => `<details name="pipe" ${i === 0 ? 'open' : ''}><summary><b>${key}</b> ${label}</summary><p>${text}</p></details>`).join('')}</div>
      </div>
      <div class="book">${plate('mindex', t('Mindex 智能知识库首页', 'Mindex knowledge base'), ['mindex1'])}</div>
    </article>
    <article id="case-2" class="research bleed">
      <p class="meta">02 / ${t('奇迹提问　·　心理学研究', 'THE MIRACLE QUESTION　·　SFBT')}</p>
      <h3>${t('“如果明早醒来，问题已经消失了，<br>你最先会注意到什么？”', '“If you woke up tomorrow and the problem was gone, what would you notice first?”')}</h3>
      <div class="split">
        ${plate('miracle-question', lenses[0][1], ['scene-flow', 'dialogue-flow'])}
        <div><div class="lenses" hidden role="group" aria-label="${t('项目视角', 'Project perspective')}">${lenses.map(([label, caption]) => `<button data-caption="${caption}">${label}</button>`).join('')}</div>
          <div aria-live="polite">${lenses.map(([, , headline, body]) => `<div class="lens-note"><p class="dek">${headline}</p><p>${body}</p></div>`).join('')}</div>
          ${link(github + 'Miracle-Question-Prompts-Guide', t('阅读提问指南', 'Read the prompt guide'))}
        </div>
      </div>
    </article>
    <article class="paired">
      <h3>${t('两种选择', 'Two choices')}<i> / UX</i></h3>
      <div class="pair-grid">
        <div id="case-3"><h4>${t('租哪台相机？', 'Which camera?')}</h4>
          ${plate('insta-rental', t('一拍即租移动端原型', 'Insta Rental mobile prototype'))}
          <p class="meta">03 / ${t('一拍即租', 'INSTA RENTAL')}</p>
          <p>${t('租客要挑选、下单和评价，商户要管理商品。我用 7 个用户端页面和 5 个商户端页面，把双方的操作连成一个可运行的前端原型。', 'Renters browse, order and review. Merchants manage inventory. I connected both sides in a working prototype with seven customer screens and five merchant screens.')}</p>
          ${link(pages + 'Insta_Rental_Platform/', t('试用租赁原型', 'Try the rental flow'))} ${link(github + 'Insta_Rental_Platform', 'GitHub')}
        </div>
        <div id="case-4"><h4>${t('选哪门课？', 'Which course?')}</h4>
          ${plate('campus-info', t('选课通课程信息界面', 'Campus course information'), ['campus-info1', 'campus-info2'])}
          <p class="meta">04 / ${t('选课通', 'CAMPUS INFO')}</p>
          <p>${t('从访谈到认知走查，我沿着学生找课的路径，梳理每一步需要哪些信息，再用高保真原型检验新的组织方式。', 'I used interviews and cognitive walkthroughs to map what students need at each step of course selection, then tested the information hierarchy in a high-fidelity prototype.')}</p>
          ${link(pages + 'Psychology-community/', t('体验选课流程', 'Try course selection'))} ${link(github + 'Psychology-community', 'GitHub')}
        </div>
      </div>
    </article>
    <article id="case-5" class="game bleed split">
      ${plate('ggj-2026', t('Mask Chess 游戏标题画面', 'Mask Chess title screen'))}
      <div><p class="meta">05 / GLOBAL GAME JAM　2026</p><h3>48<i>h</i></h3>
      <p class="dek">Mask Chess</p><p>${t('两天时间，做完一款单人回合制策略游戏。我负责需求文档与项目架构，开发了 Unity 关卡编辑器，最后把游戏打包成可以在浏览器里运行的 WebGL 版本。', 'Two days to ship a single-player turn-based strategy game. I led the design documentation and architecture, built a level editor in Unity and packaged the game for the web with WebGL.')}</p></div>
    </article>
    <details id="case-6" class="archive"><summary><span class="meta">06 / WEB</span> ${t('翻看上一版个人网站', 'Revisit the previous portfolio')}</summary>
      <div class="split">${plate('duanyun-me', t('旧版首页的黑白山景', 'Previous monochrome homepage'), ['duanyun-me2', 'duanyun-me3', 'duanyun-me4'])}
      <div><p>${t('上一版，我把项目放进复古显示器里，用粒子和滚动动画做转场。这一版，我想让每件作品决定自己的版式。', 'The last site put projects inside retro monitors with particle effects and scroll transitions. In this edition each project gets its own layout.')}</p>${link(github + 'eric-site', t('项目仓库', 'Repository'))}</div></div>
    </details>
  </section>`;
}
