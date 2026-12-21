export type Lang = 'en' | 'zh';

export interface BenchmarkItem {
  op: string;
  qelMs: number;
  gitMs: number;
}

export const INSTALL_CMD =
  'curl -fsSL https://raw.githubusercontent.com/envoku/qel/main/install.sh | sh';

export const BENCHMARKS: BenchmarkItem[] = [
  { op: 'clone --depth=50', qelMs: 6, gitMs: 86 },
  { op: 'fsck', qelMs: 822, gitMs: 1484 },
  { op: 'log -p -20', qelMs: 84, gitMs: 132 },
  { op: 'status', qelMs: 14, gitMs: 10 },
  { op: 'diff', qelMs: 7, gitMs: 6 },
  { op: 'index-pack', qelMs: 14, gitMs: 12 },
];

export const COPY = {
  en: {
    pageTitle: 'Envoku',
    pageDescription: 'Personal site of Envoku — student, open-source enthusiast, Rust fan, and author of Qel',
    navQel: 'Qel',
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
    qelMeta: 'v0.4.1 MIT OR Apache-2.0 Rust 2024',
    qelSummary:
      'A self-contained pure-Rust Git implementation covering the core client, object store, index, packfiles and delta chains, wire protocols v0 and v2, and native SSH and HTTPS transports — no curl, ssh, or OpenSSL binaries required (ง •̀_•́)ง',
    tabArchitecture: 'Architecture',
    tabBenchmarks: 'Benchmarks',
    tabInterop: 'Interop',
    archNote:
      'Only byte-level and wire-level crates are used externally (flate2 with zlib-rs, sha1, crc32fast, ureq with rustls, russh with tokio) — object formats, protocol negotiation, and Git semantics live in-tree (•̀ᴗ•́)و',
    layers: [
      {
        name: 'Primitives',
        desc: 'SHA-1 via RustCrypto, zlib streams via flate2/zlib-rs, CRC32, hex, atomic file writes',
      },
      {
        name: 'Object & Storage',
        desc: 'Loose objects, packfiles, .idx v2/v3/v4, OFS_DELTA and REF_DELTA chains, alternates',
      },
      {
        name: 'Algorithms',
        desc: 'Date-ordered revwalk, merge-base paint-down, Myers diff, 3-way merge, .gitignore rules',
      },
      {
        name: 'Wire Protocol',
        desc: 'pkt-line framing, protocol v0 and v2, shallow clones, native SSH via russh, HTTPS via rustls',
      },
    ],
    benchIntro:
      'Measured against GNU Git 2.43.0 on Linux x86-64 with warm filesystem cache (301 commits, 1,533 objects, ~2.6 MB tracked data) from qel/docs/BENCHMARKS.md ( •̀ ω •́ )✧',
    interopVerifiedTitle: 'Verified with Git 2.43.0',
    interopLimitsTitle: 'Known limitations',
    interopVerified: [
      'git fsck --strict passes on Qel-created repositories, including a 5 MB object stress test',
      'Real git clones, fetches, and pushes against qel daemon, upload-pack, and receive-pack over v0 and v2',
      'Qel clones, fetches, pulls, and pushes against git daemon, sshd, and GitHub itself',
      'git stash pop, git am, and git apply accept stashes, format-patch output, and diffs produced by Qel',
      'Ships with an installable agent skill via qel install-skill (๑•̀ㅂ•́)و✧',
    ],
    interopLimits: [
      'SHA-256 repositories work for local operations, while wire protocol object-format=sha256 negotiation is not yet advertised',
      '.gitattributes filters/CRLF, sparse-checkout, and GPG/SSH commit or tag signing are not yet implemented',
      'commit-graph, reachability bitmaps, multi-pack-index, and partial clone promisor metadata are not yet written',
      'qel daemon serves git:// without auth or TLS and is meant as a protocol endpoint, not multi-tenant hosting (´･ω･`)',
    ],
    qelRepoBtn: 'View repository',
    qelDocsBtn: 'Read benchmarks',
    aboutTitle: 'How I work',
    aboutP1:
      'I like taking small steps inside real tools, reading how other people structure code, and fixing the corners I bump into (・ω・)',
    aboutP2:
      'I also vibe code with AI: it helps me sketch an idea fast, then I go read the code myself so I actually understand what shipped (´･ω･`)',
    focusTitle: 'Current focus',
    focusItems: [
      'Systems programming and CLI tools in Rust (ง •̀_•́)ง',
      'Developer tooling, internals, and AI-assisted workflows',
      'Git, Linux, Markdown, and small open-source fixes (•̀ᴗ•́)و',
    ],
    footerNote: 'Still figuring out what to build next, and enjoying the detour',
    footerGithub: 'GitHub @Envoku',
    footerEmailCopied: 'Email copied',
    installApp: 'Install app',
  },
  zh: {
    pageTitle: 'Envoku',
    pageDescription: 'Envoku 的个人主页：学生、开源爱好者、Rust 玩家，也是 Qel 的作者',
    navQel: 'Qel',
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
    qelMeta: 'v0.4.1 MIT OR Apache-2.0 Rust 2024',
    qelSummary:
      '自包含的纯 Rust Git 实现，覆盖核心客户端、对象库、索引、packfile 与 delta 链、v0/v2 传输协议以及原生 SSH 与 HTTPS 传输，不依赖外部 curl、ssh 或 OpenSSL (ง •̀_•́)ง',
    tabArchitecture: '架构分层',
    tabBenchmarks: '性能对比',
    tabInterop: '互通与边界',
    archNote:
      '外部依赖仅限字节与传输层原语（flate2/zlib-rs、sha1、crc32fast、ureq/rustls、russh/tokio），对象格式、协议协商与 Git 语义全部在仓库内实现 (•̀ᴗ•́)و',
    layers: [
      {
        name: '基础原语',
        desc: 'RustCrypto SHA-1、flate2/zlib-rs 压缩流、CRC32、十六进制与原子文件写入',
      },
      {
        name: '对象与存储',
        desc: '松散对象、packfile、.idx v2/v3/v4、OFS_DELTA 与 REF_DELTA 链、alternates',
      },
      {
        name: '核心算法',
        desc: '按提交时间遍历、merge-base 涂色算法、Myers diff、三方合并与 .gitignore 规则',
      },
      {
        name: '传输协议',
        desc: 'pkt-line 帧、v0 与 v2 协议、浅克隆、基于 russh 的原生 SSH 与基于 rustls 的 HTTPS',
      },
    ],
    benchIntro:
      '在 Linux x86-64 热缓存下与 GNU Git 2.43.0 实测对比（301 次提交、1533 个对象、约 2.6 MB 跟踪数据），数据取自 qel/docs/BENCHMARKS.md ( •̀ ω •́ )✧',
    interopVerifiedTitle: '已验证与 Git 2.43.0 互通',
    interopLimitsTitle: '已知边界',
    interopVerified: [
      'Qel 创建的仓库可通过 git fsck --strict（含 5 MB 大对象压力测试）',
      '原生 git 可通过 v0 和 v2 协议向 qel daemon、upload-pack、receive-pack 克隆、拉取与推送',
      'Qel 可直接对接 git daemon、sshd 与 GitHub 本身完成克隆、拉取与推送',
      'git stash pop、git am 与 git apply 可直接读取 Qel 生成的 stash、补丁和 diff',
      '内置可安装 Agent 技能（qel install-skill）(๑•̀ㅂ•́)و✧',
    ],
    interopLimits: [
      'SHA-256 仓库已支持本地操作，传输层暂未协商 object-format=sha256',
      '暂未实现 .gitattributes 过滤与 CRLF、sparse-checkout 以及 GPG/SSH 提交和标签签名',
      '暂未写入 commit-graph、bitmap、multi-pack-index 与 partial clone 的 promisor 元数据',
      'qel daemon 仅提供无鉴权无 TLS 的 git:// 协议端点，不用于多租户托管 (´･ω･`)',
    ],
    qelRepoBtn: '查看仓库',
    qelDocsBtn: '查看基准文档',
    aboutTitle: '我的方式',
    aboutP1:
      '喜欢钻进真实工具里看源码、看别人怎么组织代码，遇到顺手能改的小问题就试着修掉 (・ω・)',
    aboutP2:
      '平时也会和 AI 一起 vibe code：先快速把想法搭出来，再自己把代码读一遍，弄明白到底写了什么 (´･ω･`)',
    focusTitle: '最近关注',
    focusItems: [
      '用 Rust 写系统工具与 CLI (ง •̀_•́)ง',
      '开发者工具、底层原理与 AI 辅助工作流',
      'Git、Linux、Markdown 与小型开源修复 (•̀ᴗ•́)و',
    ],
    footerNote: '还在琢磨下一个想做的东西，挺享受这段绕路',
    footerGithub: 'GitHub @Envoku',
    footerEmailCopied: '已复制邮箱',
    installApp: '安装应用',
  },
} as const;
