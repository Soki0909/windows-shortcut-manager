// The figures below the hero. Each part has the form its content asks for: a grid of windows, wide
// steps with the app's own controls, a map between two programs, a branching path, rows of what
// stays and what goes, one plain statement, a keyboard to end on.
import { THEMES, appIcon, browser, button, captionButtons, chip, keycap, lines, miniPage, pageKey, rect, rise, svg, tabGroup, text, tile, windowFrame } from "./kit.mjs";

const at = (x, y, s) => `<g transform="translate(${x} ${y})">
${s}
</g>`;
const M = { c: "muted" }, B = { b: true };
const flowR = (x, y, w) => `<path class="flow" d="M${x} ${y}h${w}m-7 -6l7 6l-7 6"/>`;
const flowD = (x, y, h) => `<path class="flow" d="M${x} ${y}v${h}m-6 -7l6 7l6 -7"/>`;
const field = (x, y, w, s) => `${rect(x + 0.75, y + 0.75, w - 1.5, 28.5, 5, "win")}
${s ? text(x + 10, y + 20, s, 14) : ""}`;
/** The mouse pointer over the control that is pressed in this step. */
const pointer = (x, y) => `<path class="pointer" d="M${x} ${y}v17l4.5-4 3 7 3.4-1.5-3-6.8h6z"/>`;
const pointerCss = (t) => `.pointer{fill:${t.text};stroke:${t.surface};stroke-width:1.5}`;

export const VERSION = "1.0.1";
// ---- download ------------------------------------------------------------------------------
const tray = (x, y) => `<path class="icon" stroke-width="4" d="M${x + 14} ${y}v17m-8 -8l8 8l8 -8M${x} ${y + 18}v6h28v-6"/>`;
export function download(W, theme) {
  const row = W >= 600, wide = W >= 800, kw = row ? (wide ? 430 : 370) : W, s = wide ? 25 : W < 400 ? 18.5 : 21;
  const note = [`v${VERSION}（x64）・無料`, "管理者権限も.NETの追加も不要"];
  return svg(W, row ? 84 : 140, theme, `${rect(0, 10, kw, 72, 14, "f-deep")}
${rect(0, 1, kw, 72, 14, "f-primary")}
${tray(row ? 32 : 22, 25)}
${text(row ? 82 : 66, 46, "Windows版をダウンロード", s, { b: true, c: "onPrimary" })}
${row ? lines(kw + 26, 34, note, wide ? 17 : 15, 25, M) : lines(2, 108, note, 15, 22, M)}`);
}

// ---- links: every link of the page is a button (or a row, see dev) ---------------------------
// The icon says what a press does: an arrow opens a page, a tray downloads a file.
export function linkButton({ label, note, icon }, W, theme) {
  const row = W >= 600, wide = W >= 800, kw = row ? (wide ? 430 : 370) : W, h = row ? 50 : 66;
  const y = 1 + h / 2, ix = kw - (row ? 40 : 42);
  const mark = icon === "save" ? `<path class="arrow" stroke-width="3" d="M${ix + 9} ${y - 11}v14m-6 -6l6 6l6 -6M${ix} ${y + 4}v6h18v-6"/>` : rise(ix + 1, y - 8, 16, 4);
  return svg(W, h + 14, theme, `${rect(0, 7, kw, h, 12, "f-keyLine")}
${rect(0.75, 1.75, kw - 1.5, h - 1.5, 11.5, "key")}
${text(row ? 24 : 18, row ? y + 6.5 : 28, label, row ? 18 : 17.5, B)}
${row ? text(kw + 26, y + 6, note, wide ? 16 : 15, M) : text(18, 52, note, 14.5, M)}
${mark}`);
}

/** The quiet link to README-text.md: small and without a key, so that it does not compete with the buttons. */
export function textLink(label, W, theme) {
  return svg(W, 34, theme, `${text(2, 22, label, 15, M)}
${rise(12 + [...label].reduce((w, c) => w + (c < "\x7f" ? 8 : 15), 0), 11, 10, 2.5)}`);
}

// ---- kinds: what can be registered, and what its key does ----------------------------------
export const KINDS = [
  { key: "Q", name: "Webサイト", desc: ["指定したページを", "既定のブラウザーで", "開きます。"], scene: (w, h) => w < 180 ? `${windowFrame(0, 0, w, h, 28)}
${rect(10, 7, w - 20, 15, 5, "field")}
${rect(12, 40, w * 0.45, 8, 4, "f-soft")}
${rect(12, 54, w - 24, 8, 4, "f-soft")}` : `${browser(0, 0, w, h, { url: "example.com", size: 14 })}
${rect(16, 54, Math.round(w * 0.45), 8, 4, "f-soft")}
${h > 90 ? rect(16, 74, w - 32, 8, 4, "f-soft") : ""}` },
  { key: "A", name: "Windowsアプリ", desc: ["指定したアプリを", "起動します。"], scene: (w, h) => `${windowFrame(0, 0, w, h, 28)}
${captionButtons(w - 12, 14)}
${rect(12, 38, Math.round(w * 0.26), h - 50, 5, "f-soft")}
${rect(Math.round(w * 0.26) + 22, 38, w - 34 - Math.round(w * 0.26), h - 50, 5, "f-soft")}` },
  { key: "B", name: "BAT・CMDファイル", desc: ["指定したファイルを", "元の場所から", "実行します。"], scene: (w, h) => `${windowFrame(0, 0, w, h, 28)}
${captionButtons(w - 12, 14)}
<path class="f-console" d="M1.5 28H${w - 1.5}V${h - 11}a9.5 9.5 0 0 1 -9.5 9.5H11a9.5 9.5 0 0 1 -9.5 -9.5Z"/>
<path class="prompt" d="M16 42l7 6-7 6M30 55h12"/>
<path class="prompt dim" d="M52 48h${Math.round(w * 0.36)}"/>` },
  { key: "G", name: "Chromeのタブグループ", desc: ["開いているグループを", "展開・折りたたみます。"], need: "Tab Bridge拡張が必要", scene: (w, h) => tabGroup(w, h) },
];
export const kindsAlt = "割り当ての例。Webサイト（Qキー）: 指定したページを既定のブラウザーで開きます。Windowsアプリ（Aキー）: 指定したアプリを起動します。BAT・CMDファイル（Bキー）: 指定したファイルを元の場所から実行します。Chromeのタブグループ（Gキー）: Chromeで開いているグループを展開・折りたたみします。別途、Tab Bridge拡張が必要です。";
export function kinds(W, theme) {
  const words = (x, y, k, s, lh) => `${lines(x, y, k.desc, s, lh, M)}
${k.need ? text(x, y + k.desc.length * lh + 2, k.need, 14, { b: 600, c: "changedText" }) : ""}`;
  if (W < 500) {
    // Phone: one block per key, read as "this key -> this happens".
    const sw = W < 400 ? 128 : 168, pitch = 148;
    return svg(W, 4 * pitch - 18, theme, KINDS.map((k, i) => at(0, i * pitch, `${tile(0, 0, 40, 40, k.key, "", "saved")}
${text(52, 27, k.name, 19, B)}
${at(0, 50, k.scene(sw, 74))}
${words(sw + 16, 68, k, 15, 22)}`)).join("\n"));
  }
  const wide = W >= 800, gap = wide ? 32 : 24, cw = (W - gap) / 2, sh = wide ? 126 : 100, pitch = wide ? 224 : 244;
  return svg(W, 2 * pitch - (wide ? 34 : 14), theme, KINDS.map((k, i) => at((i % 2) * (cw + gap), Math.floor(i / 2) * pitch, wide
    ? `${tile(0, 0, 48, 48, k.key, "", "saved")}
${text(62, 33, k.name, 24, B)}
${at(0, 62, k.scene(204, sh))}
${words(222, 84, k, 15.5, 25)}`
    : `${tile(0, 0, 42, 42, k.key, "", "saved")}
${text(54, 28, k.name, 20, B)}
${at(0, 54, k.scene(cw, sh))}
${words(0, 178, k.desc.length > 2 ? { ...k, desc: [k.desc[0] + k.desc[1], k.desc[2]] } : k, 14.5, 22)}`)).join("\n"));
}

// ---- install -------------------------------------------------------------------------------
const assets = (w) => `${windowFrame(0, 0, w, 126, 26)}
${text(18, 52, "Assets", 17, B)}
${rect(12.5, 64.5, w - 25, 44, 6, "field")}
<path class="file" d="M26 74h11l7 7v17H26zM37 74v7h7"/>
${text(56, 92, "Setup … .exe", 15)}
${pointer(w - 52, 82)}`;
const startMenu = (w) => `${rect(0.75, 0.75, w - 1.5, 124.5, 10, "win")}
${[0, 1, 2, 3].map((i) => rect(Math.round(18 + (i * (w - 24)) / 4), 16, Math.round((w - 24) / 4 - 12), 26, 6, "f-soft")).join("\n")}
${rect(12, 58, w - 24, 52, 10, "changed")}
${appIcon(26, 67, 34)}
${text(74, 90, "Shortcut Manager", 16.5, B)}
${pointer(w - 44, 82)}`;
export function install(W, theme) {
  const t = THEMES[theme], css = `${pointerCss(t)}.file{fill:none;stroke:${t.muted};stroke-width:1.5;stroke-linejoin:round}`;
  const cap = ["ダウンロードして実行", "スタートメニューから開く"];
  if (W < 500) return svg(W, 366, theme, `${text(0, 20, cap[0], 18, B)}
${at(0, 34, assets(W))}
${flowD(36, 170, 22)}
${text(0, 222, cap[1], 18, B)}
${at(0, 236, startMenu(W))}`, css);
  const g = W >= 800 ? 74 : 48, w = (W - g) / 2;
  return svg(W, 166, theme, `${text(0, 20, cap[0], 19, B)}
${text(w + g, 20, cap[1], 19, B)}
${at(0, 36, assets(w))}
${flowR(w + 12, 99, g - 24)}
${at(w + g, 36, startMenu(w))}`, css);
}
export function unsigned(W, theme) {
  const small = W < 500, s = small ? ["未署名のため、", "警告が出ることがあります"] : ["未署名のため、SmartScreenの警告が出ることがあります"], H = small ? 74 : 56;
  return svg(W, H, theme, `${rect(0.75, 0.75, W - 1.5, H - 1.5, 8, "warn")}
${text(24, H / 2 + 11, "!", 32, { b: true, c: "f-warnText" })}
${lines(52, small ? 32 : 35, s, small ? 17 : 18.5, 25, { b: true, c: "f-warnText" })}`);
}

// ---- the four registration steps, with the app's own controls ------------------------------
export const STEPS = [
  { t: "ガイドを開く", h: 104, scene: (w) => `${rect(0.75, 0.75, w - 1.5, 102.5, 10, "win")}
${text(18, 36, "Webサイトを1件登録", 16, B)}
${button(18, 54, 148, "Webサイトを追加")}
${pointer(156, 74)}` },
  { t: "内容を入力する", h: 114, scene: (w) => `${text(0, 21, "名前", 14.5, M)}
${field(44, 0, w - 44 - 98, "サンプル")}
${text(w - 88, 21, "キー", 14.5, M)}
${field(w - 50, 0, 50, "Q")}
${text(0, 63, "URL", 14.5, M)}
${field(44, 42, w - 44, "https://example.com/")}
${button(w - 112, 84, 112, "候補に保存")}
${pointer(w - 16, 101)}` },
  { t: "テストして反映", h: 112, scene: (w) => `${button(0, 12, 118, "対象をテスト")}
${flowR(128, 27, w - 128 - 104)}
${at(w - 94, 0, `${windowFrame(0, 0, 94, 54, 18)}
${rect(12, 30, 44, 7, 3.5, "f-soft")}`)}
${button(0, 76, 118, "変更を反映")}
${flowR(128, 91, w - 128 - 104)}
${chip(w - 94, 75, 94, "保存済み", "saved")}` },
  { t: "閉じて、押す", h: 92, hot: true, scene: (w) => {
    const y = 20, plus = (x) => `<path class="plus" d="M${x - 4} ${y + 21}h8M${x} ${y + 17}v8"/>`, pw = w > 330 ? 126 : w > 300 ? 62 : 60;
    return `${keycap(0, y, 54, 44, "Ctrl", { size: 16, depth: 6 })}
${plus(62)}
${keycap(70, y, 46, 44, "Alt", { size: 16, depth: 6 })}
${plus(124)}
${keycap(132, y, 46, 44, "Q", { hit: true, size: 23, depth: 6 })}
${rise(w - pw - (w > 330 ? 50 : 36), 32, 20, 6)}
${at(w - pw, 6, miniPage(pw, 78))}`;
  } },
];
export const STEP_ALT = [
  "手順1。初回ガイドの「Webサイトを1件登録」の画面で「Webサイトを追加」を押す。",
  "手順2。名前に「サンプル」、URLにhttps://example.com/、キーにQを入れ、「候補に保存」を押す。",
  "手順3。「対象をテスト」でページが開き、「変更を反映」でキーが保存済みになる。",
  "手順4。アプリを閉じてCtrl+Alt+Qを押すと、ページが開く。",
];
export function step(i, W, theme) {
  const t = THEMES[theme], s = STEPS[i], css = `${pointerCss(t)}${s.hot ? `.arrow,.plus{stroke:${t.heroText}}` : ""}`;
  const num = { b: true, c: s.hot ? "f-heroText" : "f-arrow" }, head = { b: true, c: s.hot ? "f-heroText" : "text" };
  const box = (H) => rect(0.5, 0.5, W - 1, H - 1, 14, s.hot ? "heroPanel" : "panel");
  if (W < 500) {
    const p = 18, H = 60 + s.h + 18;
    return svg(W, H, theme, `${box(H)}
${text(p, 45, i + 1, 40, num)}
${text(p + 38, 41, s.t, 22, head)}
${at(p, 60, s.scene(W - 2 * p))}`, css);
  }
  const wide = W >= 800, H = s.h + 40, sw = wide ? 410 : 316, p = wide ? 32 : 20;
  return svg(W, H, theme, `${box(H)}
${text(p, H / 2 + 26, i + 1, 74, num)}
${text(p + (wide ? 72 : 58), H / 2 + 10, s.t, wide ? 28 : 22, head)}
${at(W - sw - p, 20, s.scene(sw))}`, css);
}

// ---- Tab Bridge: what is carried between Chrome and Shortcut Manager -----------------------
const num = (x, y, n) => pageKey(x, y, 30, 27, n, { size: 16, depth: 4, hit: true });
const folder = (w) => `<path class="changed" d="M1 8a6 6 0 0 1 6 -6h${w * 0.3}l8 9h${w * 0.7 - 22}a6 6 0 0 1 6 6v${w * 0.5}a6 6 0 0 1 -6 6H7a6 6 0 0 1 -6 -6z"/>`;
const inChrome = (w) => `${windowFrame(0, 0, w, 164, 30)}
${text(14, 21, "Chrome", 14.5, B)}
${captionButtons(w - 12, 15)}
${text(14, 66, "Tab Bridge", 14.5, B)}
${button(w - 14 - 96, 46, 96, "IDをコピー")}
${rect(14, 100, w - 28, 34, 6, "f-arrow")}
${text(w / 2, 123, "グループ名", 15, { b: true, a: "middle", c: "f-surface" })}
<path class="group" d="M15.5 142H${w - 16}"/>`;
const inApp = (w) => `${windowFrame(0, 0, w, 164, 30)}
${appIcon(10, 6, 18)}
${text(35, 21, "Shortcut Manager", 14.5, B)}
${w > 220 ? captionButtons(w - 12, 15) : ""}
${text(14, 66, "拡張機能ID", 14.5)}
${field(98, 46, w - 112, "")}
${tile(14, 98, 40, 40, "G", "", "changed")}
${field(62, 103, w - 76, "グループ名")}`;
export const bridgeAlt = "Tab Bridgeの準備。1、ZIPを今後も使うフォルダーに展開する。2、そのフォルダーをChromeに読み込む。3、Tab Bridgeの「IDをコピー」で得たIDを、Shortcut Managerの「拡張機能ID」へ貼り付ける。4、Chromeのタブグループと同じグループ名を、Shortcut Managerで空いているキーに登録する。";
export function bridge(W, theme) {
  if (W < 500) return svg(W, 470, theme, `${at(0, 0, folder(56))}
${num(76, 6, "1")}
${text(116, 26, "ZIPをフォルダーへ展開", 16.5, B)}
${flowD(28, 54, 22)}
${num(76, 50, "2")}
${text(116, 70, "Chromeに読み込む", 16.5, B)}
${at(0, 90, inChrome(W))}
${flowD(28, 264, 28)}
${num(50, 264, "3")}
${text(90, 284, "IDを貼る", 16.5, B)}
${num(W - 128, 264, "4")}
${text(W - 88, 284, "同じ名前", 16.5, B)}
${at(0, 304, inApp(W))}`);
  const wide = W >= 800, f = wide ? 100 : 66, g1 = wide ? 60 : 34, g2 = wide ? 96 : 76, w = Math.floor((W - f - g1 - g2) / 2), x1 = f + g1, x2 = x1 + w + g2;
  return svg(W, 212, theme, `${num(0, 2, "1")}
${text(38, 23, "展開", 17, B)}
${at(0, 92, folder(f))}
${num(x1, 2, "2")}
${text(x1 + 40, 23, "Chromeに読み込む", 17, B)}
${flowR(f + 6, 126, g1 - 14)}
${num(x2, 2, "3")}
${text(x2 + 38, 23, "IDを貼る", wide ? 17 : 15.5, B)}
${num(x2 + (wide ? 136 : 114), 2, "4")}
${text(x2 + (wide ? 174 : 151), 23, "同じ名前", wide ? 17 : 15.5, B)}
${at(x1, 46, inChrome(w))}
${at(x2, 46, inApp(w))}
${num(x1 + w + g2 / 2 - 15, 66, "3")}
${flowR(x1 + w + 10, 107, g2 - 20)}
${num(x1 + w + g2 / 2 - 15, 126, "4")}
<path class="flow" d="M${x1 + w + 12} 167h${g2 - 24}M${x1 + w + 12} 174h${g2 - 24}"/>`);
}

// ---- trouble: one test, two ways to go -----------------------------------------------------
export const WAYS = [
  { big: "開かない", say: "起動先を確認", list: ["登録したURLやファイルの場所", "タブグループは、グループ名と、", "拡張を有効にしたChromeプロファイル"] },
  { big: "開く", say: "キーを確認", list: ["「変更を反映」が済んでいるか", "同じキーを別のアプリなどが使って", "いれば、別の文字キーを試す"] },
];
export const troubleAlt = "まず「対象をテスト」を押す。テストでも開かない場合は、登録したURLやファイルの場所を確認する。Chromeタブグループの場合は、グループ名と拡張を有効にしたChromeプロファイルも確認する。テストでは開く場合は、「変更を反映」が済んでいるか確認する。同じキーを別のショートカットやアプリが使っている場合は、別の文字キーを試す。";
const dots = (x, y, list, s, lh) => list.map((l, i) => `${i < 2 ? `<circle class="f-arrow" cx="${x + 4}" cy="${y + i * lh - 5}" r="3.5"/>\n` : ""}${text(x + 17, y + i * lh, l, s)}`).join("\n");
const testKey = (y, w, h, s) => `${rect(0, y + 7, w, h, 10, "f-keyLine")}
${rect(0.75, y + 0.75, w - 1.5, h - 1.5, 9.5, "key")}
${text(w / 2, y + h / 2 + s * 0.36, "対象をテスト", s, { b: true, a: "middle" })}`;
export function trouble(W, theme) {
  const nothing = (x, y, w, h) => `<rect class="gone" x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="8"/>
<path class="flow" d="M${x + w / 2 - 9} ${y + h / 2 - 9}l18 18m0 -18l-18 18"/>`;
  const branch = (x, y, h, w) => `<path class="flow" d="M${x} ${y}v${h - 10}a10 10 0 0 0 10 10h${w}m-7 -6l7 6l-7 6"/>`;
  if (W < 500) {
    const block = (i, y) => `${text(48, y, WAYS[i].big, 25, { b: true, c: "f-big" })}
${text(48, y + 32, WAYS[i].say, 18, B)}
${dots(28, y + 62, WAYS[i].list, W < 400 ? 15 : 16, 25)}`;
    return svg(W, 396, theme, `${testKey(0, 150, 44, 17)}
${branch(10, 58, 32, 18)}
${block(0, 102)}
${branch(10, 58, 204, 18)}
${block(1, 272)}
${at(W - 74, 72, nothing(0, 0, 74, 52))}
${at(W - 74, 242, `${windowFrame(0, 0, 74, 52, 18)}
${rect(12, 30, 34, 7, 3.5, "f-soft")}`)}`);
  }
  const wide = W >= 800, kw = wide ? 172 : 132, bx = wide ? 262 : 186, sw = wide ? 128 : 0, rail = kw + (wide ? 26 : 14);
  const row = (i, y) => `${text(bx, y + 34, WAYS[i].big, 27, { b: true, c: "f-big" })}
${text(bx + (i ? 68 : 122), y + 32, WAYS[i].say, wide ? 21 : 19, B)}
${dots(bx + 2, y + 68, WAYS[i].list, wide ? 16 : 15.5, 26)}
${wide ? (i ? at(W - sw, y + 14, miniPage(sw, 84)) : nothing(W - sw, y + 14, sw, 84)) : ""}`;
  const ye = 22, yo = 178, ym = 100;
  return svg(W, 290, theme, `${testKey(ym - 30, kw, 56, wide ? 20 : 17)}
<path class="flow" d="M${kw + 6} ${ym}H${rail}M${bx - 16} ${ye}H${rail + 10}a10 10 0 0 0 -10 10V${yo - 10}a10 10 0 0 0 10 10H${bx - 16}M${bx - 23} ${ye - 6}l7 6l-7 6M${bx - 23} ${yo - 6}l7 6l-7 6"/>
${row(0, 0)}
${row(1, 156)}`);
}

// ---- keep: what each operation does to your settings ---------------------------------------
export const keepAlt = "反映する: 変更を反映するときに、保存済み設定と管理ショートカットなどを自動でバックアップし、「確認と復旧」から復元できる。更新する: 更新版のインストーラーを実行すると、設定とバックアップを引き継ぐ。削除する: 本体は消える。設定、バックアップ、登録済みのショートカットキーは残る。";
const BR = ["", 0, "break"];
const flowChips = (x, y, items, gap) => {
  let cx = x, cy = y;
  return items.map(([s, w, st]) => {
    if (st === "break") { cx = x; cy += 38; return ""; }
    const X = cx; cx += w + gap;
    if (st === "word") return text(X, cy + 20, s, 15, B);
    if (st === "gone") return `<rect class="gone" x="${X + 0.75}" y="${cy + 0.75}" width="${w - 1.5}" height="28.5" rx="8"/>
${text(X + w / 2, cy + 20, s, 14, { a: "middle", c: "muted" })}`;
    if (st === "button") return button(X, cy, w, s);
    if (st === "arrow") return flowR(X, cy + 15, w);
    return chip(X, cy, w, s, "saved");
  }).filter(Boolean).join("\n");
};
export function keep(W, theme) {
  const small = W < 500, wide = W >= 800, rowH = small ? 126 : 82;
  const rows = [
    ["反映する", [["変更を反映", 98, "button"], ["", 24, "arrow"], ["自動バックアップ", 138], small ? BR : ["", 24, "arrow"], ["「確認と復旧」から復元", 170, "word"]]],
    ["更新する", [["更新版を実行", 112, "button"], small ? BR : ["", 24, "arrow"], ["設定", 54], ["バックアップ", 108], ["は引き継ぐ", 80, "word"]]],
    ["削除する", [["本体", 54, "gone"], ["は消える", 66, "word"], ...(small ? [BR] : []), ["設定", small ? 48 : 54], ["バックアップ", small ? 97 : 108], ["登録済みのキー", small ? 110 : 122], ["は残る", 45, "word"]]],
  ];
  const x = small ? 0 : wide ? 220 : 116;
  return svg(W, rowH * 3 - (small ? 6 : 10), theme, rows.map(([n, items], i) => {
    const y = i * rowH;
    return `${i ? `<path class="rule" d="M0 ${y - 4}H${W}"/>` : ""}
${text(0, y + (small ? 28 : 46), n, small ? 22 : wide ? 25 : 22, { b: true, c: "f-big" })}
${flowChips(x, y + (small ? 40 : 20), items, W < 400 ? 6 : 8)}`;
  }).join("\n"), `.rule{stroke:${THEMES[theme].keyLine};stroke-width:1.5}`);
}

// ---- local: the one statement about privacy ------------------------------------------------
export function local(W, theme) {
  const t = THEMES[theme], css = `.screenframe{fill:${t.surface};stroke:${t.big};stroke-width:4}.stand{fill:none;stroke:${t.big};stroke-width:4;stroke-linecap:round}`;
  const pc = `${rect(2, 2, 176, 110, 12, "screenframe")}
<path class="stand" d="M90 114v14M58 130h64"/>
${chip(18, 42, 66, "設定", "saved")}
${chip(96, 42, 66, "ログ", "saved")}`;
  const big = { b: true, c: "f-big" }, sub = "テレメトリの送信やクラウド同期はありません。";
  if (W < 500) return svg(W, 250, theme, `${pc}
${lines(0, 174, ["設定もログも、", "PCの中だけ。"], 26, 36, big)}
${text(0, 244, sub, W < 400 ? 14 : 16, M)}`, css);
  const wide = W >= 800;
  return svg(W, 134, theme, `${pc}
${text(wide ? 222 : 206, wide ? 64 : 60, "設定もログも、PCの中だけ。", wide ? 30 : 26, big)}
${text(wide ? 224 : 207, wide ? 104 : 94, sub, wide ? 18 : 16, M)}`, css);
}

// ---- dev: one linked row per document ------------------------------------------------------
export const DEV = [
  ["contributing", "開発への参加", "開発環境の準備と変更の送り方", "CONTRIBUTING.md"],
  ["verification", "検証記録", "動作の確認結果", "docs/verification/VERIFICATION.md"],
  ["release", "リリースワークフロー", "配布ビルドの手順", ".github/workflows/release.yml"],
  ["security", "セキュリティポリシー", "脆弱性の報告先", "SECURITY.md"],
  ["license", "MIT License", "ソースコードのライセンス", "LICENSE"],
  ["notices", "第三者ライセンス表記", "同梱するランタイムや素材", "THIRD-PARTY-NOTICES.md"],
];
export function devRow([, name, desc], W, theme) {
  const small = W < 500, H = small ? 70 : 58;
  return svg(W, H, theme, `${text(0, small ? 30 : 36, name, small ? 19 : 21, B)}
${small ? text(0, 54, desc, 15, M) : text(W >= 800 ? 300 : 250, 36, desc, 16, M)}
${rise(W - 28, small ? 25 : 20, 18, 5)}
<path class="rule" d="M0 ${H - 1}H${W}"/>`, `.rule{stroke:${THEMES[theme].keyLine};stroke-width:1.5}`);
}

// ---- closing: the whole keyboard, one key lit ----------------------------------------------
export function closing(W, theme) {
  const t = THEMES[theme], small = W < 500, wide = W >= 800, pad = small ? 14 : 28, gap = small ? 4 : 8;
  const kw = (W - 2 * pad - 9 * gap) / 10, kh = small ? 36 : wide ? 60 : 46, top = small ? 146 : 126, H = Math.round(top + 2 * (kh + gap + 5) + kh * 0.55);
  const board = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].flatMap((r, i) => [...r].map((k, j) => {
    const x = +(pad + j * (kw + gap) + i * kw * 0.45).toFixed(1), y = top + i * (kh + gap + 5), hit = k === "Q", w = +kw.toFixed(1);
    return `${rect(x, y + 5, w, kh, 8, hit ? "f-hitSide" : "f-heroKeySide")}
${rect(x, y, w, kh, 8, hit ? "f-hit" : "f-heroKey")}
${i < 2 ? text(+(x + kw / 2).toFixed(1), y + kh / 2 + 7, k, small ? 16 : 20, { b: true, a: "middle", c: hit ? "f-hitText" : "f-heroSub" }) : ""}`;
  }));
  const x = small ? pad + 4 : pad, y = small ? 116 : 98;
  return svg(W, H, theme, `<clipPath id="c"><rect width="${W}" height="${H}" rx="14"/></clipPath>
<g clip-path="url(#c)">
${rect(0, 0, W, H, 0, "f-hero")}
${board.join("\n")}
</g>
${small ? lines(x, 46, ["まずは1つ、", "登録してみる。"], 30, 38, { b: true, c: "f-heroText" }) : text(x, 62, "まずは1つ、登録してみる。", wide ? 40 : 32, { b: true, c: "f-heroText" })}
${text(x + 28, y, "Windows版をダウンロード", small ? 17 : 19, { b: 600, c: "f-heroSub" })}
<path class="down" d="M${x + 9} ${y - 15}v11m-5 -5l5 5l5 -5M${x} ${y - 4}v5h18v-5"/>`, `.down{fill:none;stroke:${t.heroSub};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}`);
}
