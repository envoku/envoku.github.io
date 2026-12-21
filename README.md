# envoku.github.io

Personal website of [Envoku](https://github.com/envoku) and live bilingual (`EN` / `zh-CN`) documentation site for [Qel](https://github.com/envoku/qel), a self-contained pure-Rust Git implementation.

- Website: https://envoku.github.io
- Qel Documentation: https://envoku.github.io/qel/
- Qel Repository: https://github.com/envoku/qel
- Sitemap: https://envoku.github.io/sitemap.xml
- LLM Index: https://envoku.github.io/llms.txt

## What Qel is

Qel is a pure-Rust Git implementation covering the core client, object store, index, packfiles and delta chains, wire protocols v0 and v2, and native SSH/HTTPS transports. External crates are limited to byte- and wire-level primitives (`flate2`/`zlib-rs`, `sha1`, `sha2`, `crc32fast`, `ureq`/`rustls`, `russh`/`tokio`); Git semantics live in-tree with no `curl`, `ssh`, or OpenSSL required.

Qel also ships with a built-in installable agent skill (`qel install-skill`).

## How this site works

- **Single source of truth**: `scripts/fetch-qel-docs.mjs` pulls the latest English and Chinese documentation and `Cargo.toml` version directly from `envoku/qel@main` during `predev` and `prebuild`. No stale Markdown copies are committed here.
- **Static & resilient**: Built with Astro + TypeScript and inline CSS (`build.inlineStylesheets: 'always'`) so pages never lose styles on reload or offline access.
- **Full PWA**: Includes web manifest, icons (`any` and `maskable`), offline fallback, controlled Service Worker activation, and manual update checks with animated status feedback.
- **SEO & GEO**: Canonical URLs, Open Graph / Twitter Cards (`1200x630`), JSON-LD (`WebSite`, `Person`, `SoftwareSourceCode`, `BreadcrumbList`), `sitemap.xml`, `robots.txt`, and `llms.txt`.

## Local development

```sh
npm install
npm run dev
npm run build
```

`npm run dev` and `npm run build` automatically run `scripts/fetch-qel-docs.mjs`. Set `QEL_DOCS_LOCAL=1` to read from a sibling `../qel` checkout when offline.

## License

Website source for `envoku.github.io`. Qel itself is dual-licensed under MIT OR Apache-2.0.
