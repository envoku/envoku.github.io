export interface DocNavItem {
  slug: string;
  href: string;
  en: string;
  zh: string;
  sourceEn: string;
  sourceZh: string;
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
