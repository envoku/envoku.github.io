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

export const INSTALL_CMD =
  'curl -fsSL https://raw.githubusercontent.com/envoku/qel/main/install.sh | sh';

export const PROJECTS: readonly ProjectItem[] = [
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
    pageDescription: 'Personal site of Envoku — student, open-source enthusiast, Rust fan, and builder of Qel, Vela, and Dotlo Auth',
    navQel: 'Qel',
    navProjects: 'Projects',
    navAbout: 'About',
    navContact: 'Contact',
    heroTitle: "Hi, I'm Envoku",
    heroLead:
      'Student, open-source enthusiast, and Rust fan (｡•̀ᴗ-)✧ I write Rust for fun and to learn, read source code, and figure out how tools work underneath',
    heroPrimaryCta: 'Explore Qel',
    heroSecondaryCta: 'GitHub',
    sketchTitle: 'Qel hash-object sketch',
    sketchSub: 'Live Web Crypto SHA-1 (つ✧ω✧)つ',
    sketchInputLabel: 'Input text',
    sketchHeaderLabel: 'Object framing',
    sketchHashLabel: 'SHA-1 digest',
    copy: 'Copy',
    copied: 'Copied',
    qelMeta: 'MIT OR Apache-2.0 · Pure Rust',
    qelSummary:
      'A self-contained Git implementation written in Rust — only byte- and wire-level primitives come from crates, while Git semantics live in-tree with no curl, ssh, or OpenSSL required (ง •̀_•́)ง',
    qelRepoBtn: 'View repository',
    qelDocsBtn: 'Read docs',
    principles: [
      {
        title: 'In-tree Git semantics',
        desc: 'Object formats, packfiles, delta chains, and wire protocols are written in Rust instead of shelling out to git',
      },
      {
        title: 'Built for real interop',
        desc: 'Designed to speak both directions with real Git repositories, servers, and everyday developer tooling (•̀ᴗ•́)و',
      },
      {
        title: 'Ready for agents too',
        desc: 'Familiar git-style CLI paired with a built-in installable agent skill via qel install-skill (๑•̀ㅂ•́)و✧',
      },
    ],
    qelLiveNote:
      'Command reference, architecture, protocol notes, and benchmarks live in the docs synced directly from envoku/qel (・ω・)',
    qelNavCommands: 'Commands',
    qelNavArch: 'Architecture',
    qelNavProtocol: 'Wire Protocol',
    qelNavBench: 'Benchmarks',
    projectsTitle: 'Other projects',
    projectsLead:
      'More public repositories on GitHub spanning desktop tooling, browser extensions, and zero-knowledge web apps (・ω・)',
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
    pageDescription: 'Envoku 的个人主页：学生、开源爱好者、Rust 玩家，也是 Qel、Vela 与 Dotlo Auth 的作者',
    navQel: 'Qel',
    navProjects: '项目',
    navAbout: '关于',
    navContact: '联系',
    heroTitle: '你好，我是 Envoku',
    heroLead:
      '学生、开源爱好者、Rust 玩家 (｡•̀ᴗ-)✧ 写 Rust 是为了好玩和学习，喜欢读源码、修小问题，弄清楚工具底层是怎么跑起来的',
    heroPrimaryCta: '了解 Qel',
    heroSecondaryCta: 'GitHub',
    sketchTitle: 'Qel hash-object 草稿台',
    sketchSub: '浏览器实时计算 SHA-1 (つ✧ω✧)つ',
    sketchInputLabel: '输入文本',
    sketchHeaderLabel: '对象字节头',
    sketchHashLabel: 'SHA-1 摘要',
    copy: '复制',
    copied: '已复制',
    qelMeta: 'MIT OR Apache-2.0 · 纯 Rust',
    qelSummary:
      '自包含的纯 Rust Git 实现，仅引入字节与传输层基础原语，Git 核心语义全部在仓库内实现，无需依赖 curl、ssh 或 OpenSSL (ง •̀_•́)ง',
    qelRepoBtn: '查看仓库',
    qelDocsBtn: '阅读文档',
    principles: [
      {
        title: '核心语义全在仓内',
        desc: '对象格式、packfile、delta 链与传输协议全部用 Rust 编写，不壳调外部 git',
      },
      {
        title: '面向真实互通',
        desc: '围绕真实 Git 仓库、服务端与日常工具做双向兼容验证 (•̀ᴗ•́)و',
      },
      {
        title: '同时对 Agent 友好',
        desc: '熟悉的 git 风格命令，内置可通过 qel install-skill 安装的 Agent 技能 (๑•̀ㅂ•́)و✧',
      },
    ],
    qelLiveNote:
      '命令参考、架构分层、协议笔记与基准对比均在文档站实时同步自 envoku/qel 源仓 (・ω・)',
    qelNavCommands: '命令参考',
    qelNavArch: '架构分层',
    qelNavProtocol: '传输协议',
    qelNavBench: '性能对比',
    projectsTitle: '其他项目',
    projectsLead:
      'GitHub 上的其他公开项目，涵盖桌面浏览器、插件生态与零知识网页工具 (・ω・)',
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
