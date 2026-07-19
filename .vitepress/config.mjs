import { defineConfig } from "vitepress";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  lang: "zh-CN",
  title: "Yangming Mind OS",
  description: "把王阳明心学转化为现代人可执行工具的中英双语开源知识系统。",
  base: isGitHubActions ? "/Yangming-Mind-OS/" : "/",
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: [/\/LICENSE$/],
  sitemap: {
    hostname: "https://sunhaoyu-sawma.github.io/Yangming-Mind-OS/"
  },
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: isGitHubActions ? "/Yangming-Mind-OS/assets/logo.svg" : "/assets/logo.svg" }],
    ["meta", { name: "theme-color", content: "#17172b" }],
    ["meta", { property: "og:image", content: "https://raw.githubusercontent.com/sunhaoyu-sawma/Yangming-Mind-OS/main/assets/social-preview.png" }]
  ],
  themeConfig: {
    logo: "/assets/logo.svg",
    siteTitle: "Yangming Mind OS",
    nav: [
      { text: "快速开始", link: "/00_Start-Here/3分钟快速开始" },
      { text: "模板", link: "/02_Action-System/README" },
      { text: "案例", link: "/06_Examples/README" },
      { text: "来源", link: "/08_Resources/README" },
      { text: "English", link: "/07_English-Version/README" },
      { text: "Roadmap", link: "/ROADMAP" }
    ],
    sidebar: [
      {
        text: "开始",
        items: [
          { text: "从这里开始", link: "/00_Start-Here/README" },
          { text: "3 分钟快速开始", link: "/00_Start-Here/3分钟快速开始" },
          { text: "按问题选择入口", link: "/00_Start-Here/我现在遇到的问题" }
        ]
      },
      {
        text: "理解方法",
        collapsed: false,
        items: [
          { text: "核心概念", link: "/01_Core-Concepts/README" },
          { text: "知行合一", link: "/01_Core-Concepts/知行合一" },
          { text: "致良知", link: "/01_Core-Concepts/致良知" },
          { text: "事上练", link: "/01_Core-Concepts/事上练" },
          { text: "阳明行动循环", link: "/01_Core-Concepts/阳明行动循环" }
        ]
      },
      {
        text: "使用工具",
        collapsed: false,
        items: [
          { text: "行动系统", link: "/02_Action-System/README" },
          { text: "知行合一行动卡", link: "/02_Action-System/知行合一行动卡" },
          { text: "决策与情绪", link: "/03_Decision-System/README" },
          { text: "情绪事件记录", link: "/03_Decision-System/情绪事件记录模板" },
          { text: "每日练习", link: "/04_Daily-Practice/README" },
          { text: "30 天计划", link: "/04_Daily-Practice/30天入门计划" },
          { text: "AI 辅助", link: "/05_AI-Prompts/README" }
        ]
      },
      {
        text: "案例与来源",
        items: [
          { text: "案例库", link: "/06_Examples/README" },
          { text: "English Edition", link: "/07_English-Version/README" },
          { text: "来源与阅读", link: "/08_Resources/README" },
          { text: "原典出处索引", link: "/08_Resources/原典出处索引" }
        ]
      },
      {
        text: "项目",
        items: [
          { text: "FAQ", link: "/FAQ" },
          { text: "Roadmap", link: "/ROADMAP" },
          { text: "贡献指南", link: "/CONTRIBUTING" },
          { text: "Changelog", link: "/CHANGELOG" }
        ]
      }
    ],
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一篇", next: "下一篇" },
    lastUpdated: { text: "最后更新", formatOptions: { dateStyle: "medium" } },
    editLink: {
      pattern: "https://github.com/sunhaoyu-sawma/Yangming-Mind-OS/edit/main/:path",
      text: "在 GitHub 上改进此页"
    },
    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: "搜索", buttonAriaLabel: "搜索文档" },
              modal: {
                noResultsText: "没有找到结果",
                resetButtonTitle: "清除查询",
                footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" }
              }
            }
          }
        }
      }
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/sunhaoyu-sawma/Yangming-Mind-OS" }
    ],
    footer: {
      message: "原典、现代解释与项目应用明确分层。",
      copyright: "MIT License · Yangming Mind OS"
    }
  }
});
