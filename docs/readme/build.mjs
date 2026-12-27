// README figures. Run from the repository root:  node docs/readme/build.mjs
// Writes docs/readme/*.svg, the alt text in github-readme-svg.config.json and README-text.md (the README
// without images, from README.md and the data here). Do not edit these by hand.
//
// Where the look comes from
//   colours   src/ShortcutManager.Windows/Diagnostics/ThemePalette.cs (light); the dark set is
//             derived from the logo's deep indigo, assets/branding/shortcut_manager_logo.svg
//   shapes    key tile (radius 8), card (14), status colours: MainWindow.xaml, App.xaml
//   motif     the logo: a thick key and one arrow rising to the upper right
//   type      the reader's UI font, as in the app (Segoe UI on Windows); no font is embedded
// Colour meaning: indigo = the key being pressed / the primary button, lavender = not applied yet,
// green = saved. The same meanings as in the app.
// Files: kit.mjs (theme, keys, windows), headings.mjs, sections.mjs, text.mjs (README-text.md), this file (hero, screen, output).
// Drawn headings have no name in GitHub's outline, so the README keeps an <a id> with the old anchor
// in each of them and a drawn contents list near its top.
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SECTIONS, major, majorAlt, minor, minorAlt, title, tocRow } from "./headings.mjs";
import { THEMES, browser, captionButtons, keycap, lines, rect, rise, spaced, svg, text, windowFrame } from "./kit.mjs";
import * as S from "./sections.mjs";
import { readmeText } from "./text.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "..", "..");

// ---- hero: press the keys, the page opens --------------------------------------------------
// One loop, all elements share it. The still state (0 s, and reduced motion) shows the open page.
const LOOP = 10;
const BEAT = { close: 2.4, closed: 2.7, ctrl: 3.6, alt: 3.85, q: 4.1, arrow: 4.25, open: 4.5, opened: 4.8, up: 5.1 };
const pc = (s) => `${+((s / LOOP) * 100).toFixed(2)}%`;
const press = (name, at) => `@keyframes ${name}{0%,${pc(at)}{transform:none}${pc(at + 0.12)},${pc(BEAT.up)}{transform:translateY(6px)}${pc(BEAT.up + 0.15)},100%{transform:none}}`;
const heroMotion = () => `${press("kc", BEAT.ctrl)}
${press("ka", BEAT.alt)}
${press("kq", BEAT.q)}
@keyframes win{0%,${pc(BEAT.close)}{opacity:1;transform:none}${pc(BEAT.closed)},${pc(BEAT.open)}{opacity:0;transform:translate(-14px,14px) scale(.94)}${pc(BEAT.opened)},100%{opacity:1;transform:none}}
@keyframes shaft{0%,${pc(BEAT.close)}{stroke-dashoffset:0;opacity:1}${pc(BEAT.closed)}{stroke-dashoffset:0;opacity:0}${pc(BEAT.closed + 0.01)},${pc(BEAT.arrow)}{stroke-dashoffset:1;opacity:0}${pc(BEAT.arrow + 0.01)}{stroke-dashoffset:1;opacity:1}${pc(BEAT.open)},100%{stroke-dashoffset:0;opacity:1}}
@keyframes head{0%,${pc(BEAT.close)}{opacity:1}${pc(BEAT.closed)},${pc(BEAT.open - 0.05)}{opacity:0}${pc(BEAT.open)},100%{opacity:1}}
.shaft{stroke-dasharray:1}
.kc{animation:kc ${LOOP}s infinite}.ka{animation:ka ${LOOP}s infinite}.kq{animation:kq ${LOOP}s infinite}
.page{animation:win ${LOOP}s infinite;transform-box:fill-box;transform-origin:0 100%}
.shaft{animation:shaft ${LOOP}s infinite}.head{animation:head ${LOOP}s infinite}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;
const keys = (x, y, s, gap) => {
  const w = [84, 70, 70].map((v) => Math.round(v * s)), h = Math.round(66 * s), size = Math.round(22 * s);
  const plus = (px) => `<path class="plus" d="M${px - 5} ${y + h / 2}h10M${px} ${y + h / 2 - 5}v10"/>`;
  const x2 = x + w[0] + gap, x3 = x2 + w[1] + gap;
  return [keycap(x, y, w[0], h, "Ctrl", { size, cls: "kc" }), plus(x2 - gap / 2), keycap(x2, y, w[1], h, "Alt", { size, cls: "ka" }), plus(x3 - gap / 2),
    keycap(x3, y, w[2], h, "Q", { hit: true, size: Math.round(32 * s), cls: "kq" })].join("\n");
};
const page = (x, y, w, h) => {
  const pic = Math.round((w - 60) * 0.42), lx = x + 24 + pic + 14, lw = x + w - 24 - lx, top = y + 94, ph = h - 94 - 22;
  const bars = [1, 1, 0.6].map((k, i) => rect(lx, top + 2 + i * Math.min(20, (ph - 12) / 2), Math.round(lw * k), 9, 4.5, "f-soft")).join("\n");
  return `<g class="page">
${browser(x, y, w, h, { url: "https://example.com/", size: 14.5 })}
${text(x + 24, y + 76, "サンプル", 20, { b: true })}
${rect(x + 24, top, pic, ph, 8, "f-soft")}
${bars}
</g>`;
};
const HEAD = "キーを押すと、すぐ開く。";
const SUB = ["設定を反映した後は、", "アプリを閉じても使えます。"];
const STORY = "Ctrl、Alt、Qのキーを順に押すと、ブラウザーの窓が開いてhttps://example.com/の「サンプル」ページが表示される";
const heroCss = (t) => `.arrow{stroke:${t.heroText}}.plus{fill:none;stroke:${t.heroSub};stroke-width:2;stroke-linecap:round}
${heroMotion()}`;
function hero(W, theme) {
  const css = heroCss(THEMES[theme]);
  const h1 = { b: true, c: "f-heroText" }, sub = { c: "f-heroSub" };
  if (W >= 620) {
    const wide = W >= 800, H = wide ? 278 : 262, top = 28;
    const pw = wide ? 356 : 236, px = W - pw - (wide ? 32 : 20), x = wide ? 36 : 24;
    return svg(W, H, theme, `${rect(0.5, top + 0.5, W - 1, H - top - 1, 14, "heroPanel")}
${text(x, top + (wide ? 60 : 52), HEAD, wide ? 32 : 26, h1)}
${wide ? text(x, top + 93, SUB.join(""), 16, sub) : lines(x, top + 80, SUB, 14.5, 22, sub)}
${keys(x, wide ? 170 : 170, wide ? 1 : 0.86, wide ? 26 : 20)}
${wide ? rise(354, 172, 52, 13) : rise(284, 178, 36, 10)}
${page(px, 4, pw, wide ? 244 : 228)}`, css);
  }
  const n = W < 400, H = 356, x = n ? 18 : 24, pw = n ? 256 : 330;
  return svg(W, H, theme, `${rect(0.5, 0.5, W - 1, H - 25, 14, "heroPanel")}
${text(x, 46, HEAD, n ? 24 : 27, h1)}
${n ? lines(x, 74, SUB, 15, 22, sub) : text(x, 76, SUB.join(""), 15, sub)}
${keys(x, n ? 118 : 106, 0.86, 18)}
${rise(n ? W - 60 : 284, n ? 128 : 116, 36, 10)}
${page(W - pw - (n ? 14 : 24), n ? 200 : 188, pw, n ? 156 : 168)}`, css);
}

// ---- screen: the real app, in a plain window frame -----------------------------------------
// shot.png is docs/quickstart/03-applied.png (anonymous sample data) cut to 1196 x 676 and reduced
// to 256 colours, because it is embedded in every version. A phone gets the
// left part of the keyboard at a readable size instead of the whole window.
const SHOT = join(here, "shot.png");
const CROP = { 324: [18, 118, 404, 312], 424: [18, 118, 548, 322], 620: [0, 0, 1196, 676], 838: [0, 0, 1196, 676] };
function screen(W, theme) {
  const [cx, cy, cw, ch] = CROP[W], bar = 32, k = (W - 2) / cw, h = Math.round(ch * k);
  const data = readFileSync(SHOT).toString("base64");
  return svg(W, bar + h + 1, theme, `<clipPath id="c"><path d="M1 ${bar}H${W - 1}V${bar + h - 9}a9 9 0 0 1 -9 9H10a9 9 0 0 1 -9 -9Z"/></clipPath>
${windowFrame(0, 0, W, bar + h + 1, bar)}
${text(14, 21.5, "Shortcut Manager", 14)}
${captionButtons(W - 14, 16)}
<g clip-path="url(#c)"><image x="${1 - cx * k}" y="${bar - cy * k}" width="${1196 * k}" height="${676 * k}" href="data:image/png;base64,${data}"/></g>`);
}

// ---- the figures and their alt text --------------------------------------------------------
const REPO = "https://github.com/Soki0909/windows-shortcut-manager", V = `v${S.VERSION}`;
const SETUP = `${REPO}/releases/download/${V}/ShortcutManager-Setup-win-x64-${V}.exe`;
// The page has no text links: each one is a button here, or a row of the contents or of S.DEV.
const LINKS = {
  releases: ["GitHubの配布ページ", "ファイル一覧とSHA-256", `${REPO}/releases/tag/${V}`],
  guide: ["画像付きの使い方", "インストールから登録まで", "docs/quickstart/README.md"],
  matrix: ["対応環境と検証状況", "Windowsの版ごとの確認", "docs/verification/ENVIRONMENT_MATRIX.md"],
  "guide-web": ["登録画面を見ながら進める", "画像付きの使い方", "docs/quickstart/README.md"],
  bridge: ["Tab Bridgeをダウンロード", `ZIP・${V}`, `${REPO}/releases/download/${V}/ShortcutManager-TabBridge-${V}.zip`, "save"],
  issues: ["不具合を報告する", "GitHub Issues", `${REPO}/issues`],
  notes: ["リリースノート", "更新前や旧版に戻す手順", `docs/releases/${V}.md`],
  extension: ["拡張の更新手順", "Tab Bridgeの更新", "docs/verification/EXTENSION_UPDATE.md"],
  privacy: ["プライバシーポリシー", "保存する項目と削除方法", "PRIVACY.md"],
};
const ALL = [["-narrow", 324], ["-compact", 424], ["-mid", 620], ["", 838]];
const head = (draw, alt) => [draw, { alt }];
const each = (list, name, make) => Object.fromEntries(list.map((v, i) => [name(v, i), make(v, i)]));
const FIGURES = {
  title: head(title, "Shortcut Manager"),
  hero: [hero, { alt: `${HEAD}${STORY}図。${SUB.join("")}` }],
  download: [S.download, { alt: `Windows版インストーラーをダウンロード（${V}、x64）。無料。管理者権限と.NET Runtimeの追加は不要。`, href: SETUP }],
  ...each(["kinds", "start", "trouble", "keep", "dev"], (n) => `h-${n}`, (n) => head((W, t) => major(n, W, t), majorAlt(n))),
  ...each(["install", "web", "tabs"], (n) => `h-${n}`, (n) => head((W, t) => minor(n, W, t), minorAlt(n))),
  ...each(SECTIONS, (s) => `toc-${s.id}`, (s) => [(W, t) => tocRow(s, W, t), { alt: `${s.no} ${s.name}`, href: `#${{ kinds: "登録できるもの", start: "クイックスタート", trouble: "キーが反応しないとき", keep: "バックアップ更新削除", dev: "開発ライセンス" }[s.id]}` }]),
  ...each(Object.entries(LINKS), ([id]) => `link-${id}`, ([, [label, note, href, icon]]) => [(W, t) => S.linkButton({ label, note, icon }, W, t), { alt: `${label}（${note}）`, href }]),
  "link-text": [(W, t) => S.textLink("README-text.md", W, t), { alt: "README-text.md", href: "README-text.md" }],
  kinds: [S.kinds, { alt: S.kindsAlt }],
  install: [S.install, { alt: "GitHubの配布ページのAssetsからインストーラーをダウンロードして実行し、終わったらスタートメニューから「Shortcut Manager」を開く。" }],
  unsigned: [S.unsigned, { alt: "注意。未署名のため、SmartScreenの警告が出ることがあります。" }],
  ...each(S.STEP_ALT, (_, i) => `step-${i + 1}`, (alt, i) => [(W, t) => S.step(i, W, t), { alt }]),
  screen: [screen, { alt: "Shortcut Managerの一覧画面。サンプルのWebサイトにCtrl+Alt+Qが割り当てられています。" }],
  bridge: [S.bridge, { alt: S.bridgeAlt }],
  trouble: [S.trouble, { alt: S.troubleAlt }],
  keep: [S.keep, { alt: S.keepAlt }],
  local: [S.local, { alt: "設定もログも、PCの中だけ。テレメトリの送信やクラウド同期はありません。" }],
  ...each(S.DEV, (d) => `dev-${d[0]}`, (d) => [(W, t) => S.devRow(d, W, t), { alt: `${d[1]}: ${d[2]}`, href: d[3] }]),
  closing: [(W, t) => spaced(S.closing(W, t), W < 600 ? 72 : 96), { alt: "まずは1つ、登録してみる。Windows版をダウンロード", href: SETUP }],
};

// ---- contrast ------------------------------------------------------------------------------
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
function contrast() {
  // [foreground, what it sits on, minimum]. "page" is every GitHub background of that theme.
  const pairs = [["text", "page", 4.5], ["muted", "page", 4.5], ["flow", "page", 3], ["text", "panel", 4.5], ["muted", "panel", 4.5], ["text", "surface", 4.5], ["text", "bar", 4.5],
    ["muted", "surface", 4.5], ["muted", "bar", 3], ["text", "key", 4.5], ["muted", "key", 4.5], ["savedText", "saved", 4.5], ["text", "saved", 4.5], ["changedText", "changed", 4.5], ["text", "changed", 4.5],
    ["onPrimary", "primary", 4.5], ["heroText", "hero", 4.5], ["heroSub", "hero", 4.5], ["heroText", "heroKey", 4.5], ["hitText", "hit", 4.5], ["consoleText", "console", 4.5], ["surface", "arrow", 4.5], ["arrow", "page", 3], ["arrow", "panel", 3], ["big", "page", 4.5], ["warnText", "warn", 4.5], ["changedText", "page", 4.5], ["flow", "surface", 3]];
  let bad = 0, low = [99];
  for (const [theme, t] of Object.entries(THEMES)) for (const [f, b, min] of pairs) for (const bg of [].concat(t[b])) {
    const r = ratio(t[f], bg);
    if (r / min < low[0] / (low[2] ?? 1)) low = [r, `${theme} ${f} on ${b}`, min];
    if (r < min) { bad++; console.error(`contrast ${theme}: ${f} on ${b} ${r.toFixed(2)} < ${min}`); }
  }
  console.log(`contrast: ${bad} failure(s); closest ${low[1]} ${low[0].toFixed(2)} (needs ${low[2]})`);
  return bad;
}

// ---- output --------------------------------------------------------------------------------
for (const f of readdirSync(here)) if (f.endsWith(".svg") && f !== "hide.svg") rmSync(join(here, f));
for (const [name, [draw, , versions = ALL]] of Object.entries(FIGURES)) for (const [suffix, w] of versions)
  for (const theme of ["light", "dark"]) writeFileSync(join(here, `${name}${suffix}-${theme}.svg`), draw(w, theme));
const config = {
  textLinks: false, assets: "docs/readme", hide: "docs/readme/hide.svg", keep: ["shot.png"],
  // compact is drawn at 424 (default 460) so that 14px text stays above 12.5px at a 391px column.
  tiers: [{ id: "narrow", from: 0, drawn: 324 }, { id: "compact", from: 400, drawn: 424 }, { id: "mid", from: 555, drawn: 620 }, { id: "wide", from: 809, drawn: 838, suffix: "" }],
  figures: Object.fromEntries(Object.entries(FIGURES).map(([n, [, o]]) => [n, o])),
};
writeFileSync(join(repo, "github-readme-svg.config.json"), (JSON.stringify(config, null, 2) + "\n").replace(/\n/g, "\r\n"));
const parts = { hero: { head: HEAD, story: STORY, sub: SUB.join("") } }; // not in the config
const figures = Object.fromEntries(Object.entries(config.figures).map(([n, o]) => [n, { ...o, ...parts[n] }]));
writeFileSync(join(repo, "README-text.md"), readmeText(readFileSync(join(repo, "README.md"), "utf8"), figures).replace(/\n/g, "\r\n"));
if (contrast()) process.exitCode = 1;
