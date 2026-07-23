import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const width = 1080;
const height = 1440;
const output = join(process.cwd(), "promotion", "social", "xhs-launch-01");

mkdirSync(output, { recursive: true });

const colors = {
  dark: "#151622",
  darkSoft: "#252738",
  paper: "#F3F0E8",
  paperSoft: "#DED9CF",
  ink: "#1C1D28",
  muted: "#A8A7B0",
  mutedInk: "#666572",
  accent: "#C94F3D",
  line: "#393B4F"
};

const font = "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif";

function shell({ background, foreground, number, content }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="1080" height="1440" fill="${background}"/>
  <style>
    text { font-family: ${font}; fill: ${foreground}; }
    .label { font-size: 22px; font-weight: 650; letter-spacing: 3px; }
    .title { font-size: 76px; font-weight: 760; letter-spacing: -2px; }
    .body { font-size: 34px; font-weight: 450; }
    .small { font-size: 24px; font-weight: 500; }
    .number { font-size: 22px; font-weight: 650; letter-spacing: 2px; }
  </style>
  <text class="label" x="84" y="92">YANGMING MIND OS</text>
  <rect x="928" y="66" width="34" height="34" fill="${colors.accent}"/>
  ${content}
  <line x1="84" y1="1340" x2="996" y2="1340" stroke="${background === colors.dark ? colors.line : colors.paperSoft}" stroke-width="2"/>
  <text class="small" x="84" y="1390" fill="${background === colors.dark ? colors.muted : colors.mutedInk}">开源 · Markdown-first · 中英双语</text>
  <text class="number" x="996" y="1390" text-anchor="end">${number} / 06</text>
</svg>`;
}

const cards = [
  shell({
    background: colors.dark,
    foreground: colors.paper,
    number: "01",
    content: `
  <line x1="84" y1="190" x2="470" y2="190" stroke="${colors.accent}" stroke-width="8"/>
  <text class="title" x="84" y="340">我把「知行合一」</text>
  <text class="title" x="84" y="452">做成了一个</text>
  <text class="title" x="84" y="564">开源工具</text>
  <text class="body" x="88" y="760" fill="${colors.muted}">不是金句库，也不是玄学。</text>
  <text class="body" x="88" y="818" fill="${colors.muted}">从一个真实问题开始，</text>
  <text class="body" x="88" y="876" fill="${colors.muted}">最后留下行动与证据。</text>
  <rect x="716" y="884" width="196" height="196" fill="none" stroke="${colors.line}" stroke-width="2"/>
  <rect x="784" y="952" width="60" height="60" fill="${colors.accent}"/>
  <line x1="646" y1="982" x2="784" y2="982" stroke="${colors.paperSoft}" stroke-width="3"/>
  <line x1="844" y1="982" x2="982" y2="982" stroke="${colors.paperSoft}" stroke-width="3"/>
  <line x1="814" y1="814" x2="814" y2="952" stroke="${colors.paperSoft}" stroke-width="3"/>
  <line x1="814" y1="1012" x2="814" y2="1150" stroke="${colors.paperSoft}" stroke-width="3"/>`
  }),
  shell({
    background: colors.paper,
    foreground: colors.ink,
    number: "02",
    content: `
  <text class="body" x="84" y="250" fill="${colors.mutedInk}">很多人缺的不是更多道理</text>
  <text class="title" x="84" y="390">而是把理解</text>
  <text class="title" x="84" y="498">变成行为的过程</text>
  <g transform="translate(84 700)">
    <rect width="278" height="300" fill="none" stroke="${colors.paperSoft}" stroke-width="3"/>
    <text x="34" y="72" font-size="26" font-weight="650" fill="${colors.accent}">01</text>
    <text x="34" y="152" font-size="48" font-weight="720">拖延</text>
    <text x="34" y="212" font-size="25" fill="${colors.mutedInk}">知道该做</text>
    <text x="34" y="252" font-size="25" fill="${colors.mutedInk}">却迟迟没开始</text>
  </g>
  <g transform="translate(401 700)">
    <rect width="278" height="300" fill="none" stroke="${colors.paperSoft}" stroke-width="3"/>
    <text x="34" y="72" font-size="26" font-weight="650" fill="${colors.accent}">02</text>
    <text x="34" y="152" font-size="48" font-weight="720">情绪</text>
    <text x="34" y="212" font-size="25" fill="${colors.mutedInk}">感受很真实</text>
    <text x="34" y="252" font-size="25" fill="${colors.mutedInk}">但不自动等于事实</text>
  </g>
  <g transform="translate(718 700)">
    <rect width="278" height="300" fill="none" stroke="${colors.paperSoft}" stroke-width="3"/>
    <text x="34" y="72" font-size="26" font-weight="650" fill="${colors.accent}">03</text>
    <text x="34" y="152" font-size="48" font-weight="720">选择</text>
    <text x="34" y="212" font-size="25" fill="${colors.mutedInk}">想得很多</text>
    <text x="34" y="252" font-size="25" fill="${colors.mutedInk}">却没有新证据</text>
  </g>`
  }),
  shell({
    background: colors.dark,
    foreground: colors.paper,
    number: "03",
    content: `
  <text class="body" x="84" y="232" fill="${colors.muted}">一次使用，只走四步</text>
  <g transform="translate(84 320)">
    <rect width="912" height="150" fill="${colors.darkSoft}"/>
    <rect width="12" height="150" fill="${colors.accent}"/>
    <text x="52" y="68" font-size="45" font-weight="720">知道</text>
    <text x="244" y="68" font-size="28" fill="${colors.muted}">写下可确认的事实</text>
    <text x="52" y="114" font-size="23" fill="${colors.muted}">KNOW</text>
  </g>
  <g transform="translate(84 500)">
    <rect width="912" height="150" fill="${colors.darkSoft}"/>
    <rect width="12" height="150" fill="${colors.accent}"/>
    <text x="52" y="68" font-size="45" font-weight="720">校准</text>
    <text x="244" y="68" font-size="28" fill="${colors.muted}">看见情绪与动机的偏移</text>
    <text x="52" y="114" font-size="23" fill="${colors.muted}">ALIGN</text>
  </g>
  <g transform="translate(84 680)">
    <rect width="912" height="150" fill="${colors.darkSoft}"/>
    <rect width="12" height="150" fill="${colors.accent}"/>
    <text x="52" y="68" font-size="45" font-weight="720">行动</text>
    <text x="244" y="68" font-size="28" fill="${colors.muted}">做一个能产生证据的小动作</text>
    <text x="52" y="114" font-size="23" fill="${colors.muted}">ACT</text>
  </g>
  <g transform="translate(84 860)">
    <rect width="912" height="150" fill="${colors.darkSoft}"/>
    <rect width="12" height="150" fill="${colors.accent}"/>
    <text x="52" y="68" font-size="45" font-weight="720">省察</text>
    <text x="244" y="68" font-size="28" fill="${colors.muted}">回看结果，继续、调整或停止</text>
    <text x="52" y="114" font-size="23" fill="${colors.muted}">REFLECT</text>
  </g>`
  }),
  shell({
    background: colors.paper,
    foreground: colors.ink,
    number: "04",
    content: `
  <text class="body" x="84" y="238" fill="${colors.mutedInk}">用 3 分钟，处理一个真实问题</text>
  <text x="84" y="360" font-size="60" font-weight="760">不要先读完整个项目</text>
  <g transform="translate(84 480)">
    <circle cx="42" cy="42" r="42" fill="${colors.accent}"/>
    <text x="42" y="54" text-anchor="middle" font-size="34" font-weight="720" fill="${colors.paper}">1</text>
    <text x="112" y="32" font-size="34" font-weight="700">事实是什么？</text>
    <text x="112" y="78" font-size="25" fill="${colors.mutedInk}">只写可以确认的，不把推测混进来</text>
  </g>
  <g transform="translate(84 650)">
    <circle cx="42" cy="42" r="42" fill="${colors.ink}"/>
    <text x="42" y="54" text-anchor="middle" font-size="34" font-weight="720" fill="${colors.paper}">2</text>
    <text x="112" y="32" font-size="34" font-weight="700">什么正在带偏判断？</text>
    <text x="112" y="78" font-size="25" fill="${colors.mutedInk}">焦虑、证明欲、攀比、恐惧，还是逃避</text>
  </g>
  <g transform="translate(84 820)">
    <circle cx="42" cy="42" r="42" fill="${colors.ink}"/>
    <text x="42" y="54" text-anchor="middle" font-size="34" font-weight="720" fill="${colors.paper}">3</text>
    <text x="112" y="32" font-size="34" font-weight="700">下一步能小到什么程度？</text>
    <text x="112" y="78" font-size="25" fill="${colors.mutedInk}">10 分钟内能开始，完成后能留下证据</text>
  </g>
  <g transform="translate(84 990)">
    <circle cx="42" cy="42" r="42" fill="${colors.ink}"/>
    <text x="42" y="54" text-anchor="middle" font-size="34" font-weight="720" fill="${colors.paper}">4</text>
    <text x="112" y="32" font-size="34" font-weight="700">什么时候回看？</text>
    <text x="112" y="78" font-size="25" fill="${colors.mutedInk}">用结果修正判断，不把复盘写成自责</text>
  </g>`
  }),
  shell({
    background: colors.dark,
    foreground: colors.paper,
    number: "05",
    content: `
  <text class="title" x="84" y="300">这里不是一篇文章</text>
  <text class="title" x="84" y="404">而是一套可复制工具</text>
  <g transform="translate(84 600)" font-size="34" font-weight="680">
    <rect width="280" height="170" fill="${colors.darkSoft}"/><text x="32" y="74">决策校准</text><text x="32" y="120" font-size="22" fill="${colors.muted}">CHOICE</text>
    <rect x="316" width="280" height="170" fill="${colors.darkSoft}"/><text x="348" y="74">拖延处理</text><text x="348" y="120" font-size="22" fill="${colors.muted}">ACTION</text>
    <rect x="632" width="280" height="170" fill="${colors.darkSoft}"/><text x="664" y="74">情绪记录</text><text x="664" y="120" font-size="22" fill="${colors.muted}">AWARENESS</text>
    <rect y="206" width="280" height="170" fill="${colors.darkSoft}"/><text x="32" y="280">职场冲突</text><text x="32" y="326" font-size="22" fill="${colors.muted}">WORK</text>
    <rect x="316" y="206" width="280" height="170" fill="${colors.darkSoft}"/><text x="348" y="280">关系反思</text><text x="348" y="326" font-size="22" fill="${colors.muted}">BOUNDARY</text>
    <rect x="632" y="206" width="280" height="170" fill="${colors.darkSoft}"/><text x="664" y="280">30 天练习</text><text x="664" y="326" font-size="22" fill="${colors.muted}">PRACTICE</text>
  </g>
  <text class="body" x="84" y="1110" fill="${colors.muted}">GitHub 直接阅读 · Obsidian 可选 · 不依赖插件</text>`
  }),
  shell({
    background: colors.paper,
    foreground: colors.ink,
    number: "06",
    content: `
  <rect x="84" y="220" width="120" height="120" fill="${colors.accent}"/>
  <text class="title" x="84" y="500">先用一次，</text>
  <text class="title" x="84" y="608">再决定要不要</text>
  <text class="title" x="84" y="716">收藏它</text>
  <line x1="84" y1="880" x2="996" y2="880" stroke="${colors.paperSoft}" stroke-width="3"/>
  <text x="84" y="970" font-size="29" font-weight="650" fill="${colors.mutedInk}">在 GitHub 搜索</text>
  <text x="84" y="1050" font-size="48" font-weight="760">Yangming Mind OS</text>
  <text x="84" y="1120" font-size="27" fill="${colors.mutedInk}">完成 3 分钟练习，再告诉我哪里卡住</text>`
  })
];

cards.forEach((card, index) => {
  const number = String(index + 1).padStart(2, "0");
  writeFileSync(join(output, `${number}.svg`), card);
});

console.log(`Generated ${cards.length} SVG cards in ${output}`);
