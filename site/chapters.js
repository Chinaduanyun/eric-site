export function chapters(t) {
  const books = [
    [
      'Mindex',
      'LLM WIKI',
      t(
        '资料不应该每次提问都从头整理。新文件到来时，先判断它会改变哪些页面，再写入知识库。',
        'Instead of starting from raw files with every question, first identify which pages a new source changes.',
      ),
      ['Ingest', 'Lint', 'Query'],
    ],
    [
      t('奇迹提问', 'Miracle Question'),
      'SFBT',
      t(
        '同一句提问，可以用两种方式回答：把场景画出来，或沿着对话一点点描述它。',
        'One question, two ways to answer: compose a scene or describe it through a guided conversation.',
      ),
      [t('提问', 'Ask'), t('奇境绘', 'Image'), t('奇语述', 'Dialogue')],
    ],
    [
      t('一拍即租', 'Insta Rental'),
      'HCI / MVP',
      t(
        '我把租赁流程拆成两条路径：租客看到可选的商品，商户则需要能维护这些商品。两端共 12 个页面。',
        'The same listing connects two journeys: customers choose a camera, while merchants manage the inventory. Twelve screens cover both sides.',
      ),
      [t('浏览', 'Browse'), t('下单', 'Rent'), t('评价', 'Review')],
    ],
    [
      t('选课通', 'Campus Info'),
      'UX RESEARCH',
      t(
        '把访谈里听到的问题带回界面，沿着找课路径逐步走查：每次选择前，学生能看到需要的信息吗？',
        'I took questions from interviews back to the interface. At each step, could a student see what they needed before deciding?',
      ),
      [t('访谈', 'Interview'), t('走查', 'Walkthrough'), t('原型', 'Prototype')],
    ],
    [
      'Mask Chess',
      'GAME JAM / 48H',
      t(
        '在 48 小时内交付，制作关卡的工具也很重要。我写了 Unity 编辑器工具，让关卡配置和游戏逻辑分开。',
        'In a 48-hour jam the tools matter too. I built a Unity editor to keep level configuration separate from game logic.',
      ),
      ['Unity', 'Editor', 'WebGL'],
    ],
    [
      'Eric Ge',
      'WEB ARCHIVE',
      t(
        '这是网站的旧版档案。黑白山景、横向项目条和工具墙，记录了我过去如何把不同的兴趣放进同一个网页。',
        'An earlier edition in four frames: a mountain landscape, a portrait, project strips and a tool wall.',
      ),
      ['01', '02', '03', '04'],
    ],
  ];
  return books
    .map(
      ([title, category, story, steps], i) =>
        `<template id="chapter-${i + 1}"><p class="meta">0${i + 1} / ${category}</p><h2>${title}</h2><p>${story}</p><ul>${steps.map((step) => `<li>${step}</li>`).join('')}</ul></template>`,
    )
    .join('');
}
