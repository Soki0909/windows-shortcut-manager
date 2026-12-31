// Shared by every README figure: theme colours, text, keys, windows. See build.mjs for the sources.
export const THEMES = {
  light: {
    page: ["#ffffff"],
    panel: "#F4F6FA", line: "#E3E8F0", surface: "#FFFFFF", bar: "#F8FAFC", soft: "#DDE2EC",
    text: "#172033", muted: "#5B6478", key: "#FFFFFF", keyLine: "#C9D0DC",
    primary: "#4F46E5", onPrimary: "#FFFFFF", arrow: "#4F46E5",
    saved: "#126E54", onSaved: "#FFFFFF", onArrow: "#FFFFFF",
    console: "#171837", consoleText: "#E2E3FF", flow: "#667085",
    hero: "#26246A", heroLine: "#26246A", heroText: "#FFFFFF", heroSub: "#ECEEF4", heroKey: "#4034AE", heroKeySide: "#171837", keySide: "#171837", hit: "#FFFFFF", hitText: "#172033", hitSide: "#9EA0FF",
    deep: "#26246A", big: "#26246A", gone: "#667085",
  },
  dark: {
    page: ["#0d1117", "#212830"],
    panel: "#1B1D42", line: "#3A3D78", surface: "#262956", bar: "#30346A", soft: "#474C8C",
    text: "#F3F4FF", muted: "#B4B9C6", key: "#30346A", keyLine: "#5A5FA6",
    primary: "#5F58EC", onPrimary: "#FFFFFF", arrow: "#9EA0FF",
    saved: "#1F7A5E", onSaved: "#FFFFFF", onArrow: "#172033",
    console: "#0F1029", consoleText: "#E2E3FF", flow: "#A3A8D2",
    hero: "#2A2874", heroLine: "#4843B4", heroText: "#FFFFFF", heroSub: "#ECEEF4", heroKey: "#4A40BC", heroKeySide: "#171837", keySide: "#322C8C", hit: "#F3F4FF", hitText: "#172033", hitSide: "#8886EA",
    deep: "#3A33A8", big: "#C5C8FF", gone: "#A3A8D2",
  },
};
export const FONT = `-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"`;

// ---- toolkit -------------------------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const text = (x, y, s, size, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" class="${o.c ?? "text"}"${o.b ? ` font-weight="${o.b === true ? 700 : o.b}"` : ""}${o.a ? ` text-anchor="${o.a}"` : ""}>${esc(s)}</text>`;
export const lines = (x, y, arr, size, lh, o) => arr.map((s, i) => text(x, y + i * lh, s, size, o)).join("\n");
export const rect = (x, y, w, h, r, c, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"${extra}/>`;
/** Thick key, as in the logo: a side that stays, a face that can sink onto it. */
export const keycap = (x, y, w, h, label, { hit = false, size = 24, depth = 8, cls = "" } = {}) => `<g>
${rect(x, y + depth, w, h, 12, hit ? "f-hitSide" : "f-heroKeySide")}
<g class="${cls}">
${rect(x, y, w, h, 12, hit ? "f-hit" : "f-heroKey")}
${text(x + w / 2, y + h / 2 + size * 0.36, label, size, { b: hit ? 700 : 600, c: hit ? "f-hitText" : "f-heroText", a: "middle" })}
</g>
</g>`;
/** The logo's arrow: round ends, 45 degrees, rising to the upper right. */
export const rise = (x, y, s, w, cls = "") =>
  `<g class="arrow ${cls}" stroke-width="${w}"><path pathLength="1" class="shaft" d="M${x} ${y + s}L${x + s} ${y}"/><path class="head" d="M${x + s * 0.42} ${y}H${x + s}V${y + s * 0.58}"/></g>`;
export const windowFrame = (x, y, w, h, bar = 30) =>
  `${rect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 10, "win")}
<path class="f-bar" d="M${x + 1.5} ${y + bar}V${y + 11}a9.5 9.5 0 0 1 9.5-9.5H${x + w - 11}a9.5 9.5 0 0 1 9.5 9.5V${y + bar}Z"/>`;
export const captionButtons = (x, y) =>
  `<path class="glyph" d="M${x - 40} ${y}h7M${x - 26} ${y - 3.5}h7v7h-7zM${x - 11} ${y - 3.5}l7 7m0-7l-7 7"/>`;
export function browser(x, y, w, h, { url, size = 13.5 }) {
  const bar = 40;
  return `${windowFrame(x, y, w, h, bar)}
<path class="glyph" d="M${x + 22} ${y + 14.5}l-6 6l6 6M${x + 38} ${y + 14.5}l6 6l-6 6"/>
${rect(x + 58, y + 8, w - 70, 25, 8, "field")}
${text(x + 70, y + 25.5, url, size)}`;
}
export function svg(w, h, theme, body, css = "") {
  const t = THEMES[theme];
  const fills = Object.entries(t).filter(([k]) => k !== "page").map(([k, v]) => `.f-${k}{fill:${v}}`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<style>
svg{font-family:${FONT}}
${fills}
.text{fill:${t.text}}.muted{fill:${t.muted}}.onPrimary{fill:${t.onPrimary}}
.panel{fill:${t.panel};stroke:${t.line}}.win{fill:${t.surface};stroke:${t.keyLine};stroke-width:1.5}.field{fill:${t.surface};stroke:${t.line}}
.key{fill:${t.key};stroke:${t.keyLine};stroke-width:1.5}.hitEdge{fill:${t.hit};stroke:${t.hitSide};stroke-width:1.5}
.icon{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round}
.glyph{fill:none;stroke:${t.muted};stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.gone{fill:none;stroke:${t.gone};stroke-width:1.5;stroke-dasharray:5 4}.heroPanel{fill:${t.hero};stroke:${t.heroLine}}
.plus{fill:none;stroke:${t.flow};stroke-width:2;stroke-linecap:round}.tab{fill:${t.bar};stroke:${t.keyLine}}.group{stroke:${t.arrow};stroke-width:3;stroke-linecap:round}
.prompt{fill:none;stroke:${t.consoleText};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.dim{opacity:.55}
.arrow{fill:none;stroke:${t.arrow};stroke-linecap:round;stroke-linejoin:round}
.flow{fill:none;stroke:${t.flow};stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
${css}</style>
${body}
</svg>
`.replace(/\n{2,}/g, "\n").replace(/\n/g, "\r\n"); // CRLF: .editorconfig
}

/** The same figure with empty space above it. GitHub drops margins, so the space is in the image. */
export const spaced = (figure, top) => figure.replace(/ height="(\d+)" viewBox="0 0 (\S+) \1"/, (_, h, w) => ` height="${+h + top}" viewBox="0 ${-top} ${w} ${+h + top}"`);

/** The same group twice, open above and folded below, because the key switches between the two. */
export function tabGroup(w, h) {
  const cw = 26, x0 = 12 + cw + 5, tw = (w - 12 - x0) / 3, up = h > 90 ? 12 : 8, low = h - 22 - up;
  const tab = (i, y) => rect(x0 + i * tw, y, tw - 5, 22, 6, "tab");
  return `${rect(0.75, 0.75, w - 1.5, h - 1.5, 10, "win")}
${rect(12, up, cw, 22, 6, "f-arrow")}
${[0, 1, 2].map((i) => tab(i, up)).join("")}
<path class="group" d="M13.5 ${up + 27}H${w - 16}"/>
${h > 90 ? `<path class="flow" d="M${w / 2 - 8} 46v13m-4 -4l4 4l4 -4M${w / 2 + 8} 59v-13m-4 4l4 -4l4 4"/>` : ""}
${rect(12, low, cw, 22, 6, "f-arrow")}`;
}
/** Buttons look like the app's: only 変更を反映 is the primary one. The key press gets a key's side. */
export const button = (x, y, w, s) => {
  const hot = s === "変更を反映", press = s.includes("+");
  return `${press ? rect(x, y + 4, w, 28, 8, "f-keyLine") : ""}
${rect(x, y, w, press ? 28 : 30, 8, hot ? "f-primary" : "key")}
${text(x + w / 2, y + 20, s, 14, { a: "middle", b: hot || press ? 600 : 0, c: hot ? "onPrimary" : "text" })}`;
};
export const miniPage = (w, h) => `${windowFrame(0, 0, w, h, 22)}
${rect(12, 34, w * 0.45, 8, 4, "f-soft")}
${rect(12, 49, w - 24, 8, 4, "f-soft")}`;
/** The hero's key outside the hero panel. The one to press is white, so it gets an edge there. */
export const pageKey = (x, y, w, h, label, { hit = false, size = Math.round(h * 0.42), depth = 7 } = {}) => {
  const r = Math.min(12, Math.round(h * 0.24));
  return `${rect(x, y + depth, w, h, r, hit ? "f-hitSide" : "f-keySide")}
${hit ? rect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, r - 0.75, "hitEdge") : rect(x, y, w, h, r, "f-heroKey")}
${text(x + w / 2, y + h / 2 + size * 0.36, label, size, { b: hit ? 700 : 600, a: "middle", c: hit ? "f-hitText" : "f-heroText" })}`;
};
/** Small app icon drawn from the logo's shapes, for "Shortcut Manager" in menus and title bars. */
export const appIcon = (x, y, s) => `${rect(x, y + s * 0.06, s * 0.94, s * 0.94, s * 0.24, "f-deep")}
${rect(x + s * 0.08, y, s * 0.92, s * 0.92, s * 0.22, "f-primary")}
<path class="icon" stroke-width="${+(s * 0.11).toFixed(2)}" d="M${x + s * 0.36} ${y + s * 0.64}L${x + s * 0.7} ${y + s * 0.3}M${x + s * 0.48} ${y + s * 0.3}H${x + s * 0.7}V${y + s * 0.52}"/>`;
/** A label without an edge: plain, or solid green with white text for the app's 保存済み. */
export const chip = (x, y, w, s, saved = false) => `${rect(x, y, w, 30, 8, saved ? "f-saved" : "f-soft")}
${text(x + w / 2, y + 20, s, 14, { a: "middle", c: saved ? "f-onSaved" : "text" })}`;
