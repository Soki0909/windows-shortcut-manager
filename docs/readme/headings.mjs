// Drawn headings. The words are the README's own section names.
//   title (h1)  logo and name
//   major (h3)  dividing line, number, words and a small scene; the same for every section
//   minor (h4)  one step down: a numbered key for the two ordered steps, a tab group for Chrome
import { THEMES, appIcon, captionButtons, lines, pageKey, rect, rise, spaced, svg, text, windowFrame } from "./kit.mjs";

const plus = (x, y) => `<path class="plus" d="M${x - 5} ${y}h10M${x} ${y - 5}v10"/>`;
const at = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;

const keys = () => `${pageKey(0, 33, 62, 44, "Ctrl", { size: 17 })}
${plus(74, 56)}
${pageKey(86, 33, 50, 44, "Alt", { size: 17 })}
${plus(148, 56)}
${pageKey(160, 33, 46, 44, "Q", { hit: true, size: 24 })}`;

// Scenes are 250 x 84 and stand on y = 84.
const SCENES = {
  // press, and off it goes
  start: () => `${keys()}
${rise(218, 40, 24, 7.5)}`,
  // the same keys, but the arrow never comes
  trouble: () => `${keys()}
<path class="ghost" d="M217 64l24 -24M221 40h20v20"/>`,
  // copies behind the one in use
  keep: () => [2, 1, 0].map((i) => `<g transform="translate(${106 + i * 18} ${i * -13 + 28})">${windowFrame(0, 0, 100, 56, 20)}${i ? "" : `${rect(12, 30, 40, 7, 3.5, "f-soft")}${rect(12, 42, 74, 7, 3.5, "f-soft")}`}</g>`).join("\n"),
  // the inside of the window
  dev: () => `${windowFrame(106, 4, 144, 80, 24)}
${captionButtons(240, 16)}
<path class="code" d="M156 44l-12 11 12 11M200 44l12 11-12 11M184 40l-12 30"/>`,
};

/** The four keys of the figure below, each a kind of thing to open. */
const fourKeys = () => ["Q", "A", "B", "G"].map((k, i) => pageKey(i * 54 + 1, 0, 46, 43, k, { size: 21, hit: i === 0 })).join("\n");

// One system for every section, in the proportions of the owner's kz_2613 README: a dividing line on
// top (its end is the shortcut, three small keys), then number, words and a small scene on one floor.
// On a phone the scene stands above the words, beside the number, so nothing comes between the
// words and the text they introduce. GitHub draws a line under h1 and h2, so these are h3 in the README.
const LINE = 26, SCENE = 60;
const divider = (W) => `<path class="divide" d="M0 ${LINE}H${W - 62}"/>
${[0, 1, 2].map((i) => rect(W - 50 + i * 17, LINE - 7, 14, 14, 4, i < 2 ? "key" : "f-primary")).join("\n")}`;
export const SECTIONS = [["kinds", "登録できるもの"], ["start", "クイックスタート"], ["trouble", "キーが反応しないとき"], ["keep", "バックアップ・更新・削除"], ["dev", "開発・ライセンス"]]
  .map(([id, name], i) => ({ id, name, no: `0${i + 1}` }));
const section = (id) => SECTIONS.find((s) => s.id === id);
export const majorAlt = (id) => `${section(id).no} ${section(id).name}`;
export function major(id, W, theme) {
  const t = THEMES[theme], { no, name } = section(id), row = W >= 600, wide = W >= 800;
  const css = `.divide{fill:none;stroke:${t.keyLine};stroke-width:1.5}.ghost{fill:none;stroke:${t.muted};stroke-width:3.5;stroke-linecap:round;stroke-dasharray:.1 7}.code{fill:none;stroke:${t.arrow};stroke-width:4;stroke-linecap:round;stroke-linejoin:round}`;
  const floor = LINE + 28 + SCENE, size = wide ? 31 : row ? 28 : 26, k = ["start", "trouble"].includes(id) ? 0.95 : SCENE / 84; // keys carry letters, so they shrink less
  const scene = id === "kinds" ? at(W - 214, floor - 51, fourKeys()) : `<g transform="translate(${+(W - 251 * k).toFixed(1)} ${+(floor - 85 * k).toFixed(1)}) scale(${k.toFixed(3)})">
${SCENES[id]()}
</g>`;
  return svg(W, row ? floor + 8 : floor + 46, theme, `${divider(W)}
${text(0, floor, no, 44, { b: true, c: "f-arrow" })}
${text(row ? 70 : 1, row ? floor : floor + 38, name, size, { b: true, c: "f-big" })}
${scene}`, css);
}
/** One linked row per section; the numbers are the ones on the headings. */
export function tocRow({ no, name }, W, theme) {
  const H = W < 500 ? 46 : 50;
  return svg(W, H, theme, `${text(0, H / 2 + 7, no, 19, { b: true, c: "f-arrow" })}
${text(42, H / 2 + 6.5, name, 18, { b: true })}
<path class="to" d="M${W - 12} ${H / 2 - 7}v14m-6 -6l6 6l6 -6"/>
<path class="rule" d="M0 ${H - 1}H${W}"/>`, `.rule{stroke:${THEMES[theme].line};stroke-width:1.5}.to{fill:none;stroke:${THEMES[theme].arrow};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}`);
}

const MINOR = { install: ["1", "インストールする"], web: ["2", "Webサイトを1件登録する"], tabs: ["", "Chromeのタブグループを使う場合"] };
export const minorAlt = (name) => (MINOR[name][0] ? `${MINOR[name][0]}. ` : "") + MINOR[name][1];
export function minor(name, W, theme) {
  const [n, s] = MINOR[name], small = W < 600;
  const space = 24;
  if (n) return spaced(svg(W, 60, theme, `${pageKey(0, 6, 42, 42, n, { size: 23, hit: true })}
${text(small ? 54 : 58, 36, s, small ? (name === "install" ? 23 : 21) : 25, { b: true })}`), space);
  // the heading is the tab group: a coloured name with its tabs hanging on one line
  const H = small ? 88 : 62, wide = W >= 800, tw = wide ? 92 : 44;
  return spaced(svg(W, H, theme, `${rect(0, 6, 18, H - 24, 6, "f-arrow")}
${small ? lines(30, 30, ["Chromeの", "タブグループを使う場合"], 21, 29, { b: true }) : text(32, 34, s, wide ? 25 : 23, { b: true })}
${small ? "" : [0, 1, 2].map((i) => rect(W - 3 * tw + i * tw, 10, tw - 6, 32, 8, "tab")).join("\n")}
<path class="group" d="M1.5 ${H - 8}H${W - 2}"/>`), space);
}
export function title(W, theme) {
  const small = W < 600, s = small ? 44 : 64;
  return svg(W, small ? 56 : 78, theme, `${appIcon(0, small ? 4 : 6, s)}
${text(s + (small ? 10 : 18), small ? 37 : 55, "Shortcut Manager", small ? 29 : 48, { b: true, c: "f-big" })}`);
}
