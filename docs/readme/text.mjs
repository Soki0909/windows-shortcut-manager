// README-text.md: the README without images. build.mjs writes it.
// The sentences come from README.md, and what the figures say comes from the data that draws them.
// So a new version number, a changed sentence or a new figure needs only another run of build.mjs.
import { KINDS, STEPS, STEP_ALT, VERSION, WAYS } from "./sections.mjs";

// The alt text is one paragraph; these figures read better in another form.
const FORMS = {
  title: (f) => `# ${f.alt}`,
  hero: (f) => `**${f.head}** ${f.story}。${f.sub}`,
  "link-text": () => "[図のあるREADME](README.md)",
  kinds: () => ["| キーの例 | 開くもの | 動作 |", "| --- | --- | --- |",
    ...KINDS.map((k) => `| \`${k.key}\` | ${k.name} | ${k.desc.join("")}${k.need ? `${k.need}です。` : ""} |`)].join("\n"),
  unsigned: (f) => `**${f.alt}**`,
  trouble: () => WAYS.map((w) => `- **${w.big}**: ${w.say}\n${[w.list[0], w.list[1] + w.list[2]].map((s) => `  - ${s}`).join("\n")}`).join("\n"),
  keep: (f) => f.alt.split(/(?<=。)(?=[^。]{1,6}: )/).map((s) => `- ${s.replace(/^[^:]+/, "**$&**")}`).join("\n"),
  closing: (f) => f.alt.replace(/([^。]+)$/, `[$1](${f.href})`),
};
function figure(name, f) {
  if (!f) throw new Error(`README.md shows "${name}", which build.mjs does not draw`);
  if (FORMS[name]) return FORMS[name](f);
  const step = /^step-(\d)$/.exec(name);
  if (step) return `**手順${step[1]}: ${STEPS[step[1] - 1].t}**。${STEP_ALT[step[1] - 1].replace(/^手順\d。/, "")}`;
  // The number stays in the contents list: without it the headings keep the README's anchors.
  if (/^h-(kinds|start|trouble|keep|dev)$/.test(name)) return `## ${f.alt.replace(/^\d+ /, "")}`;
  if (name.startsWith("h-")) return `### ${f.alt}`;
  if (name.startsWith("toc-")) return f.alt.replace(/^0?(\d+) (.+)$/, `$1. [$2](${f.href})`);
  if (f.href) return f.alt.replace(/^(.+?)(?=（|: |$)/, `[$1](${f.href})`);
  return f.alt;
}
const code = (s) => s.replace(/(?<![`(])https:\/\/example\.com\/(?!`)/g, "`$&`");
// Words of README.md that point at an image.
const REWORD = [["上のボタンから", "上のリンクから"]];

export function readmeText(readme, figures) {
  let s = readme.replace(/\r\n/g, "\n");
  for (const [from, to] of REWORD) {
    if (!s.includes(from)) throw new Error(`README.md no longer says "${from}": update REWORD in text.mjs`);
    s = s.replaceAll(from, to);
  }
  const region = /<!-- github-readme-svg:([\w-]+) -->\n[\s\S]*?<!-- \/github-readme-svg -->/g;
  const draw = (block) => [...block.matchAll(region)].map((m) => code(figure(m[1], figures[m[1]])));
  s = s.replace(/<(p|h\d)>\n[\s\S]*?<\/\1>/g, (block, tag) => {
    const parts = draw(block);
    return parts.length > 1 ? parts.map((p) => (/^\d+\. /.test(p) ? p : `- ${p}`)).join("\n") : parts.join("");
  });
  s = s.replace(region, (block) => draw(block)[0]);
  if (/<\/?(picture|img|a|p|h\d)\b|<!--/.test(s)) throw new Error("README.md has markup that text.mjs does not turn into text");
  const old = [...new Set(s.match(/\bv\d+\.\d+\.\d+/g))].filter((v) => v !== `v${VERSION}`);
  if (old.length) throw new Error(`README.md says ${old.join(", ")}, but VERSION in sections.mjs is ${VERSION}`);
  return `<!-- docs/readme/build.mjs がREADME.mdから生成します。直接編集しないでください。 -->\n${s.trimEnd()}\n`;
}
