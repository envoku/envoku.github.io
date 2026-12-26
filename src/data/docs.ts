export type DocProjectId = 'qel' | 'vela' | 'vela-plugins' | 'dotlo-auth';

export interface DocNavItem {
  slug: string;
  href: string;
  en: string;
  zh: string;
  sourceEn: string;
  sourceZh?: string;
}

export interface DocProjectMeta {
  id: DocProjectId;
  name: string;
  docsTitleEn: string;
  docsTitleZh: string;
  repo: string;
  repoUrl: string;
  basePath: string;
  language: string;
  description: string;
  bilingual: boolean;
  licenseUrl?: string;
  nav: DocNavItem[];
}

export const QEL_NAV: DocNavItem[] = [
  {
    slug: 'overview',
    href: '/qel/',
    en: 'Overview',
    zh: '概览',
    sourceEn: 'README.md',
    sourceZh: 'README.zh-CN.md',
  },
  {
    slug: 'commands',
    href: '/qel/commands/',
    en: 'Commands',
    zh: '命令参考',
    sourceEn: 'docs/COMMANDS.md',
    sourceZh: 'docs/zh-CN/COMMANDS.md',
  },
  {
    slug: 'architecture',
    href: '/qel/architecture/',
    en: 'Architecture',
    zh: '架构分层',
    sourceEn: 'docs/ARCHITECTURE.md',
    sourceZh: 'docs/zh-CN/ARCHITECTURE.md',
  },
  {
    slug: 'protocol',
    href: '/qel/protocol/',
    en: 'Wire Protocol',
    zh: '传输协议',
    sourceEn: 'docs/PROTOCOL.md',
    sourceZh: 'docs/zh-CN/PROTOCOL.md',
  },
  {
    slug: 'storage',
    href: '/qel/storage/',
    en: 'Storage Formats',
    zh: '存储格式',
    sourceEn: 'docs/STORAGE.md',
    sourceZh: 'docs/zh-CN/STORAGE.md',
  },
  {
    slug: 'benchmarks',
    href: '/qel/benchmarks/',
    en: 'Benchmarks',
    zh: '性能对比',
    sourceEn: 'docs/BENCHMARKS.md',
    sourceZh: 'docs/zh-CN/BENCHMARKS.md',
  },
];

export const VELA_NAV: DocNavItem[] = [
  {
    slug: 'overview',
    href: '/vela/',
    en: 'Overview',
    zh: '概览',
    sourceEn: 'README.md',
  },
  {
    slug: 'plugin-development',
    href: '/vela/plugin-development/',
    en: 'Plugin Development',
    zh: '插件开发',
    sourceEn: 'docs/PLUGIN_DEVELOPMENT.md',
  },
  {
    slug: 'plugin-format',
    href: '/vela/plugin-format/',
    en: 'Plugin Format',
    zh: '插件格式',
    sourceEn: 'docs/VELA_PLUGIN_FORMAT.md',
  },
  {
    slug: 'technical-design',
    href: '/vela/technical-design/',
    en: 'Technical Design',
    zh: '技术设计',
    sourceEn: 'docs/TECHNICAL_DESIGN.md',
  },
  {
    slug: 'sdk',
    href: '/vela/sdk/',
    en: 'Vela SDK',
    zh: 'SDK 说明',
    sourceEn: 'tools/vela-sdk/README.md',
  },
];

export const VELA_PLUGINS_NAV: DocNavItem[] = [
  {
    slug: 'overview',
    href: '/vela-plugins/',
    en: 'Overview',
    zh: '概览',
    sourceEn: 'README.md',
  },
  {
    slug: 'calendar',
    href: '/vela-plugins/calendar/',
    en: 'Calendar Plugin',
    zh: '日历插件',
    sourceEn: 'plugins/calendar/README.md',
  },
];

export const DOTLO_AUTH_NAV: DocNavItem[] = [
  {
    slug: 'overview',
    href: '/dotlo-auth/',
    en: 'Overview',
    zh: '概览',
    sourceEn: 'README.md',
  },
];

export const DOCS_PROJECTS: readonly DocProjectMeta[] = [
  {
    id: 'qel',
    name: 'Qel',
    docsTitleEn: 'Qel Docs',
    docsTitleZh: 'Qel 文档',
    repo: 'envoku/qel',
    repoUrl: 'https://github.com/envoku/qel',
    basePath: '/qel/',
    language: 'Rust',
    description:
      'A self-contained pure-Rust Git implementation covering core client, storage, wire protocols v0 and v2, and native SSH/HTTPS transports',
    bilingual: true,
    licenseUrl: 'https://github.com/envoku/qel/blob/main/LICENSE-MIT',
    nav: QEL_NAV,
  },
  {
    id: 'vela',
    name: 'Vela',
    docsTitleEn: 'Vela Docs',
    docsTitleZh: 'Vela 文档',
    repo: 'envoku/vela',
    repoUrl: 'https://github.com/envoku/vela',
    basePath: '/vela/',
    language: 'TypeScript',
    description:
      'A minimalist, plugin-first, resource-conscious desktop web browser built with Electron and TypeScript',
    bilingual: false,
    nav: VELA_NAV,
  },
  {
    id: 'vela-plugins',
    name: 'Vela Plugins',
    docsTitleEn: 'Vela Plugins Docs',
    docsTitleZh: 'Vela Plugins 文档',
    repo: 'envoku/vela-plugins',
    repoUrl: 'https://github.com/envoku/vela-plugins',
    basePath: '/vela-plugins/',
    language: 'JavaScript',
    description:
      'Official external .vela v0.1 plugin repository and registry index for Vela Browser',
    bilingual: false,
    nav: VELA_PLUGINS_NAV,
  },
  {
    id: 'dotlo-auth',
    name: 'Dotlo Auth',
    docsTitleEn: 'Dotlo Auth Docs',
    docsTitleZh: 'Dotlo Auth 文档',
    repo: 'envoku/dotlo-auth',
    repoUrl: 'https://github.com/envoku/dotlo-auth',
    basePath: '/dotlo-auth/',
    language: 'TypeScript',
    description:
      'Zero-knowledge, multi-account web TOTP authenticator built on Cloudflare Workers, D1, and PWA static assets',
    bilingual: false,
    nav: DOTLO_AUTH_NAV,
  },
];

export function getDocProject(id: DocProjectId): DocProjectMeta {
  const project = DOCS_PROJECTS.find((p) => p.id === id);
  if (!project) {
    throw new Error(`Unknown docs project: ${id}`);
  }
  return project;
}
