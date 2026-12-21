export interface DocNavItem {
  href: string;
  en: string;
  zh: string;
  descEn: string;
  descZh: string;
}

export const QEL_NAV: DocNavItem[] = [
  {
    href: '/qel/',
    en: 'Overview',
    zh: '概览',
    descEn: 'Quick install, workflow tour, and interop summary',
    descZh: '快速安装、上手流程与互通概览',
  },
  {
    href: '/qel/commands/',
    en: 'Commands',
    zh: '命令参考',
    descEn: 'Porcelain, remote, server, worktree, bisect, and plumbing flags',
    descZh: '常用、远程、服务端、worktree、bisect 与底层命令速查',
  },
  {
    href: '/qel/architecture/',
    en: 'Architecture',
    zh: '架构分层',
    descEn: 'Module map from byte primitives up to wire protocol and CLI',
    descZh: '从字节原语到传输协议与命令层的模块地图',
  },
  {
    href: '/qel/protocol/',
    en: 'Wire Protocol',
    zh: '传输协议',
    descEn: 'Protocol v0 & v2 negotiation, pkt-line, fetch/push edge cases',
    descZh: 'v0 与 v2 协商、pkt-line 帧与 fetch/push 细节',
  },
  {
    href: '/qel/storage/',
    en: 'Storage Formats',
    zh: '存储格式',
    descEn: 'Loose objects, pack/idx v2, index v2–v4, refs, and INI config',
    descZh: '松散对象、pack/idx v2、index v2–v4、refs 与配置格式',
  },
  {
    href: '/qel/benchmarks/',
    en: 'Benchmarks',
    zh: '性能对比',
    descEn: 'Measured numbers against Git 2.43.0 and codec wins',
    descZh: '对比 Git 2.43.0 的实测数据与优化复盘',
  },
];

export interface CommandEntry {
  group: string;
  usage: string;
  en: string;
  zh: string;
}

export const COMMAND_GROUPS: { id: string; en: string; zh: string }[] = [
  { id: 'setup', en: 'Repository setup', zh: '仓库初始化' },
  { id: 'worktree', en: 'Working tree & index', zh: '工作区与索引' },
  { id: 'commit', en: 'Committing & refs', zh: '提交与引用' },
  { id: 'history', en: 'History & inspection', zh: '历史与查看' },
  { id: 'merge', en: 'Branching & merging', zh: '分支与合并' },
  { id: 'remote', en: 'Remotes & credentials', zh: '远程与凭据' },
  { id: 'server', en: 'Serving repositories', zh: '服务端' },
  { id: 'extras', en: 'Worktrees, bisect & submodules', zh: '工作树、二分与子模块' },
  { id: 'plumbing', en: 'Plumbing', zh: '底层命令' },
];

export const COMMANDS: CommandEntry[] = [
  {
    group: 'setup',
    usage: 'qel init [-q] [--bare] [-b <name>] [<dir>]',
    en: 'Create a repository (default branch master unless -b is passed)',
    zh: '创建仓库（默认分支为 master，可通过 -b 指定）',
  },
  {
    group: 'setup',
    usage: 'qel clone [--bare|--mirror] [-q] [-o <name>] [-b <branch>] [--depth <n>] <src> [<dir>]',
    en: 'Clone over git://, ssh://, scp-style, http(s)://, or local path with v2/v0 negotiation and shallow support',
    zh: '支持 git://、ssh://、scp 风格、http(s):// 与本地路径克隆，默认优先 v2 协商并支持 --depth 浅克隆',
  },
  {
    group: 'worktree',
    usage: 'qel add [-A|-u|-f|-n] [--] [<pathspec>...]',
    en: 'Stage files while respecting .gitignore (-u updates tracked entries only)',
    zh: '暂存文件并遵守 .gitignore（-u 仅更新已跟踪文件）',
  },
  {
    group: 'worktree',
    usage: 'qel rm [-r] [--cached] [-f] <path>... / qel mv <src> <dst>',
    en: 'Remove or move tracked files across index and worktree',
    zh: '在索引与工作区中删除或移动已跟踪文件',
  },
  {
    group: 'worktree',
    usage: 'qel status [--porcelain] [-sb] [--ignored]',
    en: 'Report staged, unstaged, untracked, and conflicted files with byte-compatible --porcelain output',
    zh: '报告暂存、未暂存、未跟踪与冲突状态，--porcelain 与 git 字节兼容',
  },
  {
    group: 'worktree',
    usage: 'qel checkout <branch> / qel switch [-c] <branch> / qel restore [--staged] [--worktree] <path>...',
    en: 'Switch branches or restore paths without clobbering uncommitted edits',
    zh: '切换分支或恢复文件，默认保护未提交修改不被覆盖',
  },
  {
    group: 'worktree',
    usage: 'qel reset [--soft|--mixed|--hard] [<rev>] [<pathspec>...]',
    en: 'Move HEAD, index, or worktree (path form resets index entries only)',
    zh: '移动 HEAD、索引或工作区（带路径时仅重置索引条目）',
  },
  {
    group: 'worktree',
    usage: 'qel clean [-f] [-d] [-x] [-n]',
    en: 'Remove untracked files (requires -f or -n)',
    zh: '清理未跟踪文件（与 git 一样需要 -f 或 -n）',
  },
  {
    group: 'commit',
    usage: 'qel commit [-a] [-m <msg>...] [-F <file>] [--amend] [--allow-empty] [--author=<ident>] [-q]',
    en: 'Create commits or merge commits when MERGE_HEAD is present',
    zh: '创建普通或合并提交（存在 MERGE_HEAD 时自动生成合并提交）',
  },
  {
    group: 'commit',
    usage: 'qel tag [-a] [-m <msg>] [-f] [-d] [-l [<pattern>]] [<name> [<rev>]]',
    en: 'Create, list, or delete lightweight and annotated tags',
    zh: '管理轻量标签与附注标签',
  },
  {
    group: 'commit',
    usage: 'qel branch [-a|-r] [-d|-D] [-m|-M] [-l] [-f] [<name> [<rev>]]',
    en: 'List, create, rename, or delete local and remote-tracking branches',
    zh: '查看、创建、重命名或删除分支',
  },
  {
    group: 'commit',
    usage: 'qel stash [push|save [-m <msg>] | pop | apply | list | drop | clear]',
    en: 'Store and restore real refs/stash commits interoperable with git stash',
    zh: '读写与 git stash 完全互通的 refs/stash 提交',
  },
  {
    group: 'history',
    usage: 'qel log [--oneline] [-n N] [-p] [--stat] [--pretty=<fmt>] [--date=<fmt>] [--all] [--follow] [-- <path>]',
    en: 'Walk commit history with git-compatible presets, format placeholders, and relative date buckets',
    zh: '查看提交历史，支持常用预设、占位符格式与和 git 一致的相对时间分桶',
  },
  {
    group: 'history',
    usage: 'qel show [--patch|--stat|--shortstat|--numstat] [-m|--cc|--first-parent] [<rev>...]',
    en: 'Inspect commits, tags, blobs, and combined merge diffs',
    zh: '查看提交、标签、对象以及合并提交的组合 diff',
  },
  {
    group: 'history',
    usage: 'qel diff [--cached|--staged] [<rev> [<rev>]] [-- <path>]',
    en: 'Myers diff with unified hunks byte-identical to git for tested cases',
    zh: 'Myers 算法生成 unified diff，已测场景与 git 字节一致',
  },
  {
    group: 'history',
    usage: 'qel blame <file> / qel annotate <file> / qel grep [-n] [-l] <pattern> [<rev>]',
    en: 'Line attribution and pattern search across history or working tree',
    zh: '逐行溯源与跨版本文本搜索',
  },
  {
    group: 'history',
    usage: 'qel describe [--tags] [--always] [<rev>] / qel name-rev <rev> / qel shortlog [-s|-n] / qel reflog [<ref>]',
    en: 'Human-readable revision names, contributor summaries, and reflog entries',
    zh: '可读引用名、贡献统计与 reflog 查看',
  },
  {
    group: 'merge',
    usage: 'qel merge [--no-ff] [--ff-only] [--abort] [-m <msg>] <rev>',
    en: 'Paint-down merge-base, fast-forward, or 3-way merge with conflict markers',
    zh: '涂色 merge-base、快进或三方合并并写入冲突标记',
  },
  {
    group: 'merge',
    usage: 'qel cherry-pick <rev>... / qel revert <rev>... / qel merge-base <a> <b> / qel merge-file <cur> <base> <other>',
    en: 'Apply, invert, or inspect commit relationships using the same 3-way engine',
    zh: '复用三方合并引擎实现拣选、回滚与公共祖先计算',
  },
  {
    group: 'merge',
    usage: 'qel rev-list [--count] [--all] [--max-count=N] [--reverse] <rev>...',
    en: 'List reachable commits supporting A..B, A...B, and ^A exclusions',
    zh: '遍历可达提交，支持 A..B、A...B 与 ^A 排除语法',
  },
  {
    group: 'merge',
    usage: 'qel rebase [--onto <o>] <upstream> [<branch>] | --continue|--skip|--abort|--quit',
    en: 'Replays commits with git-compatible .git/rebase-merge state directory',
    zh: '使用与 git 兼容的 .git/rebase-merge 状态目录执行变基',
  },
  {
    group: 'remote',
    usage: 'qel fetch [--depth <n>|--deepen <n>|--unshallow] [<remote>|<url> [<refspec>...]]',
    en: 'Fetch objects and update tracking refs over v2 or v0 with shallow adjustments',
    zh: '通过 v2 或 v0 拉取对象并更新跟踪引用，支持浅克隆边界调整',
  },
  {
    group: 'remote',
    usage: 'qel pull / qel push [-f] [-u] [-d] [--tags|--all] [<remote>|<url> [<refspec>...]]',
    en: 'Fetch + merge FETCH_HEAD, or push missing objects with report-status parsing',
    zh: 'pull 等价 fetch + merge FETCH_HEAD，push 仅发送远端缺失对象',
  },
  {
    group: 'remote',
    usage: 'qel ls-remote [<remote>|<url>] / qel remote [add|remove|set-url|get-url|show|-v]',
    en: 'Inspect remote advertisements and manage configured remotes',
    zh: '查看远端引用列表并管理 remote 配置',
  },
  {
    group: 'remote',
    usage: 'qel credential <fill|approve|reject>',
    en: 'Drives standard git credential.helper get/store/erase hooks for HTTP(S)',
    zh: '驱动标准 git credential.helper 协议（get/store/erase）服务 HTTP(S) 鉴权',
  },
  {
    group: 'server',
    usage: 'qel upload-pack [--strict] [--stateless-rpc] [--advertise-refs] <dir>',
    en: 'Serve one fetch session on stdin/stdout speaking v2 or v0',
    zh: '通过 stdin/stdout 服务一次 v2/v0 fetch 会话（供 SSH 或智能 HTTP 调用）',
  },
  {
    group: 'server',
    usage: 'qel receive-pack [--stateless-rpc] [--advertise-refs] <dir>',
    en: 'Serve one push session with validation, denyCurrentBranch, and reflogs',
    zh: '服务一次 push 会话，含引用校验、denyCurrentBranch 与 reflog 写入',
  },
  {
    group: 'server',
    usage: 'qel daemon [--port=N] [--listen=A] [--base-path=P] [--export-all] [--enable=<svc>]',
    en: 'git:// TCP daemon (upload-pack only by default, negotiates v2 per connection)',
    zh: 'git:// TCP 守护进程（默认仅启用 upload-pack，按连接协商 v2）',
  },
  {
    group: 'extras',
    usage: 'qel worktree list|add|remove|lock|unlock|prune',
    en: 'Standard $GIT_DIR/worktrees/<id> admin layout visible to real git',
    zh: '采用标准 $GIT_DIR/worktrees/<id> 布局，与原生 git 互见',
  },
  {
    group: 'extras',
    usage: 'qel bisect start|bad|good|skip|reset|log|replay',
    en: 'Binary search storing marks under refs/bisect/<term>-<oid>',
    zh: '二分定位缺陷，状态标记存于 refs/bisect/<term>-<oid>',
  },
  {
    group: 'extras',
    usage: 'qel submodule status|init|update|add',
    en: 'Matches git submodule status output (deinit/foreach/sync/summary/absorbgitdirs not implemented)',
    zh: 'status 输出与 git 一致（暂未实现 deinit/foreach/sync/summary/absorbgitdirs）',
  },
  {
    group: 'plumbing',
    usage: 'hash-object / cat-file / write-tree / read-tree / commit-tree / mktag',
    en: 'Low-level object creation and inspection',
    zh: '底层对象创建与查看',
  },
  {
    group: 'plumbing',
    usage: 'rev-parse / update-ref / symbolic-ref / for-each-ref / show-ref / name-rev',
    en: 'Resolve revisions, update refs atomically, and format ref listings',
    zh: '解析修订表达式、原子更新引用与格式化列表',
  },
  {
    group: 'plumbing',
    usage: 'ls-files / ls-tree / check-ignore / config / var',
    en: 'Index/tree listings, .gitignore diagnosis, INI config editing, and git env vars',
    zh: '索引/树列表、忽略规则诊断、INI 配置读写与环境变量查询',
  },
  {
    group: 'plumbing',
    usage: 'verify-pack / index-pack / unpack-objects / pack-objects / fsck / count-objects / pack-refs / gc',
    en: 'Pack verification, indexing, integrity checks, and reflog-aware repack',
    zh: 'pack 校验与建索引、对象库完整性检查与感知 reflog 的 gc 重打包',
  },
  {
    group: 'plumbing',
    usage: 'apply / format-patch',
    en: 'Apply unified diffs and export mbox patches accepted by git am',
    zh: '应用 unified diff 与导出可被 git am 接收的 mbox 补丁',
  },
];

export interface FullBenchmarkRow {
  op: string;
  gitMs: string;
  qelMs: string;
  ratio: string;
  gitNum: number;
  qelNum: number;
}

export const FULL_BENCHMARKS: FullBenchmarkRow[] = [
  { op: 'status', gitMs: '10 ms', qelMs: '14 ms', ratio: '~tie', gitNum: 10, qelNum: 14 },
  { op: 'add -A', gitMs: '8 ms', qelMs: '9 ms', ratio: '~tie', gitNum: 8, qelNum: 9 },
  { op: 'diff', gitMs: '6 ms', qelMs: '7 ms', ratio: 'tie', gitNum: 6, qelNum: 7 },
  { op: 'log --oneline', gitMs: '12 ms', qelMs: '26 ms', ratio: '2.2x', gitNum: 12, qelNum: 26 },
  { op: 'rev-list --all', gitMs: '9 ms', qelMs: '22 ms', ratio: '2.4x', gitNum: 9, qelNum: 22 },
  { op: 'log -p -20', gitMs: '132 ms', qelMs: '84 ms', ratio: 'Qel faster', gitNum: 132, qelNum: 84 },
  { op: 'blame', gitMs: '23 ms', qelMs: '33 ms', ratio: '1.4x', gitNum: 23, qelNum: 33 },
  { op: 'checkout', gitMs: '27 ms', qelMs: '40 ms', ratio: '1.5x', gitNum: 27, qelNum: 40 },
  { op: 'hash-object -w (20 MB)', gitMs: '100 ms', qelMs: '184 ms', ratio: '1.8x', gitNum: 100, qelNum: 184 },
  { op: 'cat-file -p (20 MB)', gitMs: '46 ms', qelMs: '115 ms', ratio: '2.5x', gitNum: 46, qelNum: 115 },
  { op: 'fsck', gitMs: '1484 ms', qelMs: '822 ms', ratio: 'Qel faster', gitNum: 1484, qelNum: 822 },
  { op: 'pack-objects (packed)', gitMs: '390 ms', qelMs: '410 ms', ratio: '~tie', gitNum: 390, qelNum: 410 },
  { op: 'index-pack', gitMs: '12 ms', qelMs: '14 ms', ratio: 'tie', gitNum: 12, qelNum: 14 },
  { op: 'clone (local path)', gitMs: '8 ms', qelMs: '7 ms', ratio: '~tie', gitNum: 8, qelNum: 7 },
  { op: 'clone via git://', gitMs: '8–9 ms', qelMs: '6–22 ms', ratio: 'tie', gitNum: 9, qelNum: 14 },
  { op: 'clone --depth=50', gitMs: '86 ms', qelMs: '6 ms', ratio: 'Qel faster', gitNum: 86, qelNum: 6 },
];

export const CODEC_WINS = [
  { op: 'pack-objects', own: '5503 ms', zlibRs: '1033 ms', git: '15–133 ms' },
  { op: 'hash-object 20 MB', own: '894 ms', zlibRs: '184 ms', git: '100 ms' },
  { op: 'cat-file 20 MB', own: '502 ms', zlibRs: '119 ms', git: '46 ms' },
  { op: 'blame', own: '178 ms', zlibRs: '33 ms', git: '23 ms' },
  { op: 'fsck', own: '4593 ms', zlibRs: '822 ms', git: '1484 ms' },
  { op: 'log -p -20', own: '316 ms', zlibRs: '84 ms', git: '132 ms' },
];
