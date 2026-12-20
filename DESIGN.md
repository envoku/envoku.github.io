# envoku.github.io 设计文档

## 1. 定位与内容边界

- **站点身份**：`envoku` 的 GitHub Pages 个人主页（`https://envoku.github.io`），独立仓库目录 `/www/home_lemon/envoku/envoku.github.io`。
- **受众与目标**：面向 Rust 开发者、开源同好与从 GitHub / `qel` 仓库点进来的访客，展示个人学习方式与当前唯一公开代表作 `qel`。
- **内容边界**：仅使用 `envoku/` 与 `qel/` 中的公开信息，绝不引入工作区内的其他私有项目。
- **语气**：延续 `envoku/README.md` 的学生 / 开源爱好者风格——坦诚、轻松、适度使用颜文字（如 `(￣▽￣)ノ`、`(・ω・)`），不装腔、不营销。
- **界面文案规范**：按钮、标题、导航、标签等界面文字默认不加标点符号（仅在正文叙述或防歧义时保留）。

## 2. 技术栈选型

- **框架**：Astro + TypeScript + 原生 CSS（CSS Custom Properties 设计令牌）
- **选型理由**：
  - GitHub Pages 为纯静态托管，Astro 默认输出零冗余静态 HTML，构建轻快，不拖垮本机内存。
  - 全程 TypeScript 保障交互组件（`qel hash-object` 在线演示、标签切换、命令复制）类型安全。
  - 不引入重型 UI 组件库，用分层 CSS 变量直接落地扁平化色块风格，便于后续长期维护。
- **部署**：GitHub Actions 自动构建并发布到 GitHub Pages（`main` 分支）。

## 3. 视觉方向（经 `frontend-design` 两轮审视）

### 第一轮规避清单

刻意避开以下常见模板腔：
- 暖米底 + 陶土橙 + 衬线大标题的默认组合
- 纯黑底 + 荧光绿/朱红的黑客终端套路
- 等宽网格、发丝描边、全直角报刊风
- 千篇一律的圆角白卡片配灰色投影和渐变光晕
- 全大写眉标、`A · B · C` 元信息拼接、`→` 箭头链接、装饰性等宽小字、标题里单独高亮某个词

### 第二轮定稿方向：冷静的 Rust 学习者工作台

取意「白天桌面上的蓝灰草稿纸与笔记本」——平实、清爽、扁平色块分层，无多余描边与投影。

#### 色彩令牌（5 核心色 + 1 反馈色）

| 令牌 | Hex | 用途 |
|---|---|---|
| `--bg-ground` | `#EEF2F5` | 全局底色（浅雾石蓝） |
| `--bg-recessed` | `#E3E9EE` | 凹槽层级色块（`qel` 展区、演示输入区） |
| `--bg-surface` | `#F9FBFC` | 抬起层级色块（正文区、内容面板） |
| `--ink-primary` | `#1E293B` | 主文字（深石墨，对比度 > 12:1） |
| `--ink-muted` | `#526273` | 次要说明文字（对比度 > 5.5:1） |
| `--accent` | `#0F6B75` | 唯一主强调色（深青绿，主操作、激活态、焦点环、基准条） |
| `--state-done` | `#1F7A5C` | 仅用于复制成功等瞬时状态反馈 |

#### 字体体系

- **标题**：`Bricolage Grotesque`（带一点轻快手工感，和颜文字与学生身份契合）
- **正文**：`IBM Plex Sans`（耐看、清晰的西文可读性；中文回退 `PingFang SC` / `Noto Sans CJK SC` / `system-ui`）
- **代码与哈希**：`JetBrains Mono`（仅用于真实 CLI 命令、SHA-1 输出和 `blob` 对象头演示，不做装饰性标签）
- **排版纪律**：正文行宽控制在 `65ch–72ch`，正文 `16px–17px`，行高 `1.65`。

#### 动效与扁平原则

- 全部结构靠 `--bg-ground` / `--bg-recessed` / `--bg-surface` 的色阶切换区分，不画厚重边框和弹窗阴影。
- 仅保留一次克制的页面首屏落位动效（尊重 `prefers-reduced-motion`）。
- 其余动效仅响应用户操作：`qel` 视图切换、实时 SHA-1 计算、复制反馈。

## 4. 页面结构与线框图

单页为主、左对齐不对称阅读节奏，移动端（`< 860px`）自动收拢为单列。

```text
+---------------------------------------------------------------+
| envoku                                    qel  About  Contact |
+---------------------------------------------------------------+
|                                                               |
|  Hi, I'm envoku (￣▽￣)ノ          +-----------------------+  |
|  Student, open-source enthusiast,  | qel hash-object sketch|  |
|  Rust fan.                         | [ hello envoku      ] |  |
|                                    | blob 12\0hello envoku |  |
|  [ Explore qel ]   GitHub          | sha1 8c3a...          |  |
|                                    +-----------------------+  |
+---------------------------------------------------------------+
| (recessed band: #E3E9EE)                                      |
|  qel                                            v0.4.1 MIT/AP2|
|  A self-contained pure-Rust Git implementation                |
|  [ curl -fsSL .../envoku/qel/main/install.sh | sh ]  Copy     |
|                                                               |
|  [ Architecture ]  [ Benchmarks ]  [ Interop ]                |
|  +---------------------------------------------------------+  |
|  | Flat layered view for the active tab                    |  |
|  +---------------------------------------------------------+  |
+---------------------------------------------------------------+
| (surface band: #F9FBFC)                                       |
|  About & Focus                                                |
|  Left: How I learn and vibe-code    Right: 3 plain focus rows |
|  with AI then read the source       - Systems & CLI in Rust   |
|                                     - Tooling & internals     |
|                                     - Small open-source fixes |
+---------------------------------------------------------------+
| (ground band: #EEF2F5)                                        |
|  Elsewhere (・ω・)                                            |
|  GitHub @envoku     envoku@icloud.com (click to copy)         |
+---------------------------------------------------------------+
```

### 核心亮点：Hero 右侧的 `qel hash-object` 实时草稿台

- 全站只把**大胆与记忆点**放在这一处。
- 用户输入任意短文本，浏览器原生 Web Crypto API 实时按 Git / `qel` 对象格式拼出 `blob <字节长度>\0<内容>` 并计算 SHA-1，直观体现 `envoku` 关注底层字节语义的兴趣。
- 外观采用柔和凹槽平面（`#E3E9EE` + `#F9FBFC`），不做成霓虹黑框终端。

### `qel` 展区（全部使用真实仓库数据）

1. **Architecture**：展示 `qel/docs/ARCHITECTURE.md` 中的分层关系（Primitives → Object/Repo → Algorithms → Wire Protocol）。
2. **Benchmarks**：用简洁水平对比条展示 `qel/docs/BENCHMARKS.md` 中实测数据（对比 Git 2.43.0）：
   - `clone --depth=50`：qel `6 ms` vs git `86 ms`
   - `fsck`：qel `822 ms` vs git `1484 ms`
   - `log -p -20`：qel `84 ms` vs git `132 ms`
   - `status`：qel `14 ms` vs git `10 ms`
   - `diff`：qel `7 ms` vs git `6 ms`
   - `index-pack`：qel `14 ms` vs git `12 ms`
3. **Interop**：摘要展示与真实 Git 2.43.0 的双向互通验证，以及坦诚的已知边界（SHA-256 暂限本地、暂不支持 `.gitattributes`/签名/partial clone 完整元数据）。

## 5. 目录规划

```text
envoku.github.io/
  DESIGN.md
  package.json
  astro.config.mjs
  tsconfig.json
  src/
    styles/tokens.css
    layouts/BaseLayout.astro
    components/
      HashObjectDemo.tsx    # 实时 blob + SHA-1 演示（TS）
      QelShowcase.tsx       # Architecture / Benchmarks / Interop 切换
    data/qel.ts             # 从 qel 文档整理的结构化真实数据
    pages/index.astro
  .github/workflows/deploy.yml
```

## 6. 质量底线

- 响应式覆盖桌面端与移动端。
- 全键盘可达，焦点环统一为 `--accent`。
- 尊重 `prefers-reduced-motion`。
- 零私有项目信息泄露，提交前检查无多余文件与敏感凭据。

## 7. 待用户确认事项

1. **网站语言**：默认全英文（与 `envoku/README.md` 和 `qel/` 保持一致），还是中英双语切换？
2. **视觉方向与交互草稿台**：是否认可「浅雾石蓝 + 深青绿 + `qel hash-object` 实时草稿台」？
3. **仓库与 Git 身份**：是否现在初始化 `envoku.github.io` 本地仓？提交作者 `user.name` / `user.email` 与目标 GitHub 账号确认使用哪个？
4. **域名**：继续用默认 `https://envoku.github.io`，还是另有自定义域名？
