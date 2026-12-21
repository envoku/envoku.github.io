import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'src', 'generated', 'qel');
const LOCAL_QEL = path.resolve(ROOT, '..', 'qel');
const RAW_BASE = 'https://raw.githubusercontent.com/envoku/qel/main';

const PAGES = [
  { slug: 'overview', en: 'README.md', zh: 'README.zh-CN.md' },
  { slug: 'commands', en: 'docs/COMMANDS.md', zh: 'docs/zh-CN/COMMANDS.md' },
  { slug: 'architecture', en: 'docs/ARCHITECTURE.md', zh: 'docs/zh-CN/ARCHITECTURE.md' },
  { slug: 'protocol', en: 'docs/PROTOCOL.md', zh: 'docs/zh-CN/PROTOCOL.md' },
  { slug: 'storage', en: 'docs/STORAGE.md', zh: 'docs/zh-CN/STORAGE.md' },
  { slug: 'benchmarks', en: 'docs/BENCHMARKS.md', zh: 'docs/zh-CN/BENCHMARKS.md' },
];

const INTERNAL_MAP = new Map([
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
]);

const REPO_FILES = new Set([
  'CONTRIBUTING.md',
  'SECURITY.md',
  'CHANGELOG.md',
  'LICENSE-MIT',
  'LICENSE-APACHE',
  'install.sh',
]);

async function fetchText(relPath) {
  if (process.env.QEL_DOCS_LOCAL !== '1') {
    const url = `${RAW_BASE}/${relPath}`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (res.ok) return await res.text();
    } catch {
      // Fall back to sibling local checkout when offline.
    }
  }

  const localPath = path.join(LOCAL_QEL, relPath);
  return await fs.readFile(localPath, 'utf8');
}

function cleanMarkdown(md, sourcePath) {
  const sourceDir = path.posix.dirname(sourcePath);

  // Strip upstream repo's redundant language switcher line (our top nav switches live).
  const withoutLangLine = md.replace(
    /^\s*\[English\]\([^)]+\)\s*\|\s*\[?简体中文\]?(?:\([^)]+\))?\s*$\n*/m,
    '',
  ).replace(
    /^\s*English\s*\|\s*\[简体中文\]\([^)]+\)\s*$\n*/m,
    '',
  );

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
      INTERNAL_MAP.get(normalized) ??
      INTERNAL_MAP.get(cleanTarget.replace(/^\.\//, ''));
    if (mapped) {
      return `](${mapped}${hash})`;
    }

    const baseName = path.posix.basename(normalized);
    if (REPO_FILES.has(normalized) || REPO_FILES.has(baseName)) {
      return `](https://github.com/envoku/qel/blob/main/${normalized}${hash})`;
    }

    return full;
  });
}

async function main() {
  await fs.rm(OUT_DIR, { recursive: true, force: true });
  await fs.mkdir(path.join(OUT_DIR, 'en'), { recursive: true });
  await fs.mkdir(path.join(OUT_DIR, 'zh'), { recursive: true });

  const cargoToml = await fetchText('Cargo.toml');
  const versionMatch = cargoToml.match(/^version\s*=\s*"([^"]+)"/m);
  const version = versionMatch ? versionMatch[1] : 'unknown';

  await Promise.all(
    PAGES.flatMap((page) => [
      fetchText(page.en).then((text) =>
        fs.writeFile(
          path.join(OUT_DIR, 'en', `${page.slug}.md`),
          cleanMarkdown(text, page.en),
          'utf8',
        ),
      ),
      fetchText(page.zh).then((text) =>
        fs.writeFile(
          path.join(OUT_DIR, 'zh', `${page.slug}.md`),
          cleanMarkdown(text, page.zh),
          'utf8',
        ),
      ),
    ]),
  );

  await fs.writeFile(
    path.join(OUT_DIR, 'meta.json'),
    JSON.stringify({ version, source: 'envoku/qel@main', syncedAt: new Date().toISOString() }, null, 2),
    'utf8',
  );

  console.log(`Synced ${PAGES.length} bilingual Qel docs (v${version})`);
}

main().catch((err) => {
  console.error('Failed to sync Qel docs:', err);
  process.exit(1);
});
