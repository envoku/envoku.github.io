import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GENERATED_ROOT = path.join(ROOT, 'src', 'generated');

const PROJECTS = [
  {
    id: 'qel',
    repo: 'envoku/qel',
    branch: 'main',
    bilingual: true,
    versionFile: 'Cargo.toml',
    versionKind: 'toml',
    pages: [
      { slug: 'overview', en: 'README.md', zh: 'README.zh-CN.md' },
      { slug: 'commands', en: 'docs/COMMANDS.md', zh: 'docs/zh-CN/COMMANDS.md' },
      { slug: 'architecture', en: 'docs/ARCHITECTURE.md', zh: 'docs/zh-CN/ARCHITECTURE.md' },
      { slug: 'protocol', en: 'docs/PROTOCOL.md', zh: 'docs/zh-CN/PROTOCOL.md' },
      { slug: 'storage', en: 'docs/STORAGE.md', zh: 'docs/zh-CN/STORAGE.md' },
      { slug: 'benchmarks', en: 'docs/BENCHMARKS.md', zh: 'docs/zh-CN/BENCHMARKS.md' },
    ],
    internalMap: new Map([
      ['README.md', '/qel/'],
      ['README.zh-CN.md', '/qel/'],
      ['docs/README.md', '/qel/'],
      ['docs/zh-CN/README.md', '/qel/'],
      ['docs/COMMANDS.md', '/qel/commands/'],
      ['docs/zh-CN/COMMANDS.md', '/qel/commands/'],
      ['COMMANDS.md', '/qel/commands/'],
      ['docs/ARCHITECTURE.md', '/qel/architecture/'],
      ['docs/zh-CN/ARCHITECTURE.md', '/qel/architecture/'],
      ['ARCHITECTURE.md', '/qel/architecture/'],
      ['docs/PROTOCOL.md', '/qel/protocol/'],
      ['docs/zh-CN/PROTOCOL.md', '/qel/protocol/'],
      ['PROTOCOL.md', '/qel/protocol/'],
      ['docs/STORAGE.md', '/qel/storage/'],
      ['docs/zh-CN/STORAGE.md', '/qel/storage/'],
      ['STORAGE.md', '/qel/storage/'],
      ['docs/BENCHMARKS.md', '/qel/benchmarks/'],
      ['docs/zh-CN/BENCHMARKS.md', '/qel/benchmarks/'],
      ['BENCHMARKS.md', '/qel/benchmarks/'],
    ]),
    repoFiles: new Set([
      'CONTRIBUTING.md',
      'SECURITY.md',
      'CHANGELOG.md',
      'LICENSE-MIT',
      'LICENSE-APACHE',
      'install.sh',
    ]),
  },
  {
    id: 'vela',
    repo: 'envoku/vela',
    branch: 'main',
    bilingual: false,
    versionFile: 'package.json',
    versionKind: 'json',
    pages: [
      { slug: 'overview', src: 'README.md' },
      { slug: 'plugin-development', src: 'docs/PLUGIN_DEVELOPMENT.md' },
      { slug: 'plugin-format', src: 'docs/VELA_PLUGIN_FORMAT.md' },
      { slug: 'technical-design', src: 'docs/TECHNICAL_DESIGN.md' },
      { slug: 'sdk', src: 'tools/vela-sdk/README.md' },
    ],
    internalMap: new Map([
      ['README.md', '/vela/'],
      ['docs/PLUGIN_DEVELOPMENT.md', '/vela/plugin-development/'],
      ['PLUGIN_DEVELOPMENT.md', '/vela/plugin-development/'],
      ['docs/VELA_PLUGIN_FORMAT.md', '/vela/plugin-format/'],
      ['VELA_PLUGIN_FORMAT.md', '/vela/plugin-format/'],
      ['docs/TECHNICAL_DESIGN.md', '/vela/technical-design/'],
      ['TECHNICAL_DESIGN.md', '/vela/technical-design/'],
      ['tools/vela-sdk/README.md', '/vela/sdk/'],
    ]),
    repoFiles: new Set(['AGENTS.md', 'package.json']),
  },
  {
    id: 'vela-plugins',
    repo: 'envoku/vela-plugins',
    branch: 'main',
    bilingual: false,
    versionFile: 'plugins/calendar/manifest.json',
    versionKind: 'json',
    pages: [
      { slug: 'overview', src: 'README.md' },
      { slug: 'calendar', src: 'plugins/calendar/README.md' },
    ],
    internalMap: new Map([
      ['README.md', '/vela-plugins/'],
      ['plugins/calendar/README.md', '/vela-plugins/calendar/'],
    ]),
    repoFiles: new Set([]),
  },
  {
    id: 'dotlo-auth',
    repo: 'envoku/dotlo-auth',
    branch: 'main',
    bilingual: false,
    versionFile: 'package.json',
    versionKind: 'json',
    pages: [{ slug: 'overview', src: 'README.md' }],
    internalMap: new Map([['README.md', '/dotlo-auth/']]),
    repoFiles: new Set(['package.json', 'cloudflare.config.ts']),
  },
];

async function fetchText(project, relPath) {
  const localOnly = process.env.DOCS_LOCAL === '1' || process.env.QEL_DOCS_LOCAL === '1';
  if (!localOnly) {
    const url = `https://raw.githubusercontent.com/${project.repo}/${project.branch}/${relPath}`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (res.ok) return await res.text();
    } catch {
      // Fall back to sibling local checkout when offline.
    }
  }

  const localPath = path.resolve(ROOT, '..', project.id, relPath);
  return await fs.readFile(localPath, 'utf8');
}

function parseVersion(raw, kind) {
  if (!raw) return 'main';
  if (kind === 'toml') {
    const match = raw.match(/^version\s*=\s*"([^"]+)"/m);
    return match ? match[1] : 'main';
  }
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed.version === 'string' && parsed.version ? parsed.version : 'main';
  } catch {
    return 'main';
  }
}

function cleanMarkdown(md, project, sourcePath) {
  const sourceDir = path.posix.dirname(sourcePath);

  // Strip upstream repo's redundant language switcher line (our top nav switches live).
  const withoutLangLine = md
    .replace(/^\s*\[English\]\([^)]+\)\s*\|\s*\[?简体中文\]?(?:\([^)]+\))?\s*$\n*/m, '')
    .replace(/^\s*English\s*\|\s*\[简体中文\]\([^)]+\)\s*$\n*/m, '');

  return withoutLangLine.replace(/\]\(([^)\s]+)\)/g, (full, rawHref) => {
    if (
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('#')
    ) {
      return full;
    }

    const hashIdx = rawHref.indexOf('#');
    const cleanTarget = hashIdx >= 0 ? rawHref.slice(0, hashIdx) : rawHref;
    const hash = hashIdx >= 0 ? rawHref.slice(hashIdx) : '';

    const normalized = path.posix
      .normalize(path.posix.join(sourceDir, cleanTarget))
      .replace(/^\.\//, '');

    const mapped =
      project.internalMap.get(normalized) ??
      project.internalMap.get(cleanTarget.replace(/^\.\//, ''));
    if (mapped) {
      return `](${mapped}${hash})`;
    }

    const baseName = path.posix.basename(normalized);
    if (project.repoFiles.has(normalized) || project.repoFiles.has(baseName)) {
      return `](https://github.com/${project.repo}/blob/${project.branch}/${normalized}${hash})`;
    }

    // Any other relative link points safely to the upstream GitHub repo.
    return `](https://github.com/${project.repo}/blob/${project.branch}/${normalized}${hash})`;
  });
}

async function syncProject(project) {
  const outDir = path.join(GENERATED_ROOT, project.id);
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.mkdir(outDir, { recursive: true });

  let version = 'main';
  if (project.versionFile) {
    try {
      const raw = await fetchText(project, project.versionFile);
      version = parseVersion(raw, project.versionKind);
    } catch {
      version = 'main';
    }
  }

  if (project.bilingual) {
    await fs.mkdir(path.join(outDir, 'en'), { recursive: true });
    await fs.mkdir(path.join(outDir, 'zh'), { recursive: true });
    await Promise.all(
      project.pages.flatMap((page) => [
        fetchText(project, page.en).then((text) =>
          fs.writeFile(
            path.join(outDir, 'en', `${page.slug}.md`),
            cleanMarkdown(text, project, page.en),
            'utf8',
          ),
        ),
        fetchText(project, page.zh).then((text) =>
          fs.writeFile(
            path.join(outDir, 'zh', `${page.slug}.md`),
            cleanMarkdown(text, project, page.zh),
            'utf8',
          ),
        ),
      ]),
    );
  } else {
    await Promise.all(
      project.pages.map((page) =>
        fetchText(project, page.src).then((text) =>
          fs.writeFile(
            path.join(outDir, `${page.slug}.md`),
            cleanMarkdown(text, project, page.src),
            'utf8',
          ),
        ),
      ),
    );
  }

  await fs.writeFile(
    path.join(outDir, 'meta.json'),
    JSON.stringify(
      {
        id: project.id,
        version,
        source: `${project.repo}@${project.branch}`,
        syncedAt: new Date().toISOString(),
      },
      null,
      2,
    ),
    'utf8',
  );

  console.log(`Synced ${project.pages.length} doc(s) for ${project.repo} (${version})`);
}

async function main() {
  await fs.mkdir(GENERATED_ROOT, { recursive: true });
  for (const project of PROJECTS) {
    await syncProject(project);
  }
}

main().catch((err) => {
  console.error('Failed to sync docs:', err);
  process.exit(1);
});
