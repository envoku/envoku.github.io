export type Lang = 'en' | 'zh';

export interface ProjectItem {
  id: string;
  name: string;
  repoUrl: string;
  repoLabel: string;
  docsUrl: string;
  language: string;
  tag: Record<Lang, string>;
  summary: Record<Lang, string>;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'qel',
    name: 'Qel',
    repoUrl: 'https://github.com/envoku/qel',
    repoLabel: 'envoku/qel',
    docsUrl: '/qel/',
    language: 'Rust',
    tag: {
      en: 'Git Implementation',
      zh: '纯 Rust Git',
    },
    summary: {
      en: 'Self-contained pure-Rust Git implementation with wire protocol v0/v2, native SSH/HTTPS transports, full Git interop, and a built-in agent skill',
      zh: '自包含的纯 Rust Git 实现，支持 v0/v2 传输协议、原生 SSH/HTTPS、真实 Git 互通与内置 Agent 技能',
    },
  },
  {
    id: 'vela',
    name: 'Vela',
    repoUrl: 'https://github.com/envoku/vela',
    repoLabel: 'envoku/vela',
    docsUrl: '/vela/',
    language: 'TypeScript',
    tag: {
      en: 'Desktop Browser',
      zh: '桌面浏览器',
    },
    summary: {
      en: 'Minimalist, plugin-first, resource-conscious Electron browser with isolated UtilityProcess extensions and idle tab suspension',
      zh: '极简、插件优先且注重资源治理的 Electron 浏览器，支持独立 UtilityProcess 扩展与后台标签自动休眠',
    },
  },
  {
    id: 'vela-plugins',
    name: 'Vela Plugins',
    repoUrl: 'https://github.com/envoku/vela-plugins',
    repoLabel: 'envoku/vela-plugins',
    docsUrl: '/vela-plugins/',
    language: 'JavaScript',
    tag: {
      en: 'Plugin Registry',
      zh: '插件源',
    },
    summary: {
      en: 'Official external .vela v0.1 plugins and registry index for Vela Browser, built and published via GitHub Actions',
      zh: 'Vela 浏览器的官方外部 .vela v0.1 插件仓库与索引源，由 GitHub Actions 自动打包发布',
    },
  },
  {
    id: 'dotlo-auth',
    name: 'Dotlo Auth',
    repoUrl: 'https://github.com/envoku/dotlo-auth',
    repoLabel: 'envoku/dotlo-auth',
    docsUrl: '/dotlo-auth/',
    language: 'TypeScript',
    tag: {
      en: 'Web TOTP PWA',
      zh: '零知识 TOTP',
    },
    summary: {
      en: 'Zero-knowledge multi-account web TOTP authenticator on Cloudflare Workers and D1 with client-side AES-GCM encryption and offline cache',
      zh: '基于 Cloudflare Workers 与 D1 的零知识多账户网页 TOTP 验证器，支持端侧 AES-GCM 加密与离线缓存',
    },
  },
];

export const COPY = {
  en: {
    pageTitle: 'Envoku',
    pageDescription:
      'Personal site of Envoku — student, open-source enthusiast, Rust fan, and builder of Qel, Vela, Vela Plugins, and Dotlo Auth',
    navProjects: 'Projects',
    navAbout: 'About',
    navContact: 'Contact',
    heroTitle: "Hi, I'm Envoku",
    heroLead:
      'Student, open-source enthusiast, and Rust fan (｡•̀ᴗ-)✧ I write Rust for fun and to learn, explore TypeScript and web tooling, and figure out how tools work underneath',
    heroPrimaryCta: 'Explore projects',
    heroSecondaryCta: 'GitHub',
    heroIndexTitle: 'Public repositories',
    heroIndexSub: 'Open docs synced from GitHub (・ω・)',
    projectsTitle: 'Projects',
    projectsLead:
      'Four public repositories covering systems tools, desktop browsing, plugin ecosystems, and zero-knowledge web apps (・ω・)',
    projectsReadDocs: 'Read docs',
    projectsViewRepo: 'View repository',
    aboutTitle: 'How I work',
    aboutP1:
      'I like taking small steps inside real tools, reading how other people structure code, and fixing the corners I bump into (・ω・)',
    aboutP2:
      'I also vibe code with AI: it helps me sketch an idea fast, then I go read the code myself so I actually understand what shipped (´･ω･`)',
    focusTitle: 'Current focus',
    focusItems: [
      'Systems programming and CLI tools in Rust (ง •̀_•́)ง',
      'Web technologies, exploring TypeScript and React',
      'Developer tooling, internals, and AI-assisted workflows',
      'Git, Linux, Markdown, and small open-source fixes (•̀ᴗ•́)و',
    ],
    footerNote: 'Still figuring out what to build next, and enjoying the detour',
    footerGithub: 'GitHub @Envoku',
    footerX: 'X @envokuio',
    footerEmailCopied: 'Email copied',
    installApp: 'Install app',
  },
  zh: {
    pageTitle: 'Envoku',
    pageDescription:
      'Envoku 的个人主页：学生、开源爱好者、Rust 玩家，也是 Qel、Vela、Vela Plugins 与 Dotlo Auth 的作者',
    navProjects: '项目',
    navAbout: '关于',
    navContact: '联系',
    heroTitle: '你好，我是 Envoku',
    heroLead:
      '学生、开源爱好者、Rust 玩家 (｡•̀ᴗ-)✧ 写 Rust 是为了好玩和学习，也在探索 TypeScript 和 Web 工具，弄清楚工具底层是怎么跑起来的',
    heroPrimaryCta: '浏览项目',
    heroSecondaryCta: 'GitHub',
    heroIndexTitle: '公开项目',
    heroIndexSub: '文档同步自 GitHub (・ω・)',
    projectsTitle: '项目',
    projectsLead:
      '四个公开仓库，涵盖系统工具、桌面浏览器、插件生态与零知识网页应用 (・ω・)',
    projectsReadDocs: '阅读文档',
    projectsViewRepo: '查看仓库',
    aboutTitle: '我的方式',
    aboutP1:
      '喜欢钻进真实工具里看源码、看别人怎么组织代码，遇到顺手能改的小问题就试着修掉 (・ω・)',
    aboutP2:
      '平时也会和 AI 一起 vibe code：先快速把想法搭出来，再自己把代码读一遍，弄明白到底写了什么 (´･ω･`)',
    focusTitle: '最近关注',
    focusItems: [
      '用 Rust 写系统工具与 CLI (ง •̀_•́)ง',
      'Web 技术，正在探索 TypeScript 与 React',
      '开发者工具、底层原理与 AI 辅助工作流',
      'Git、Linux、Markdown 与小型开源修复 (•̀ᴗ•́)و',
    ],
    footerNote: '还在琢磨下一个想做的东西，挺享受这段绕路',
    footerGithub: 'GitHub @Envoku',
    footerX: 'X @envokuio',
    footerEmailCopied: '已复制邮箱',
    installApp: '安装应用',
  },
} as const;
