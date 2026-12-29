const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("@playwright/test");

const root = path.resolve(__dirname);
const manualRoot = path.join(root, "user-manual");
const output = path.join(manualRoot, "GameCanvas-User-Manual.pdf");

const chapters = [
  ["introduction.md", "Introduction"],
  ["getting-started.md", "Getting started"],
  ["projects.md", "Working with projects"],
  ["editors/index.md", "Editors and tools"],
  ["editors/code.md", "Code editor"],
  ["editors/sprites.md", "Sprites editor"],
  ["editors/animations.md", "Anims editor"],
  ["editors/tiles.md", "Tiles editor"],
  ["editors/maps.md", "Maps editor"],
  ["editors/paths.md", "Paths editor"],
  ["editors/layer2.md", "Layer 2 editor"],
  ["editors/font.md", "Font editor"],
  ["editors/sound-effects.md", "SFX editor"],
  ["editors/music.md", "Music editor"],
  ["building-games.md", "Building games"],
  ["language-guide.md", "Programming language guide"],
  ["api-reference.md", "Complete language and API reference"],
  ["tutorials.md", "Tutorials"],
  ["troubleshooting.md", "Troubleshooting"],
  ["quick-reference.md", "Quick reference"]
];

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<em>$1</em>");
}

function imageDataUri(imagePath) {
  if (!fs.existsSync(imagePath)) return "";
  return `data:image/png;base64,${fs.readFileSync(imagePath).toString("base64")}`;
}

function markdownToHtml(markdown, sourceFile) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  let html = "";
  let listType = null;
  let inCode = false;
  let code = [];
  let codeLanguage = "";
  let tableRows = null;

  const closeList = () => {
    if (listType) html += `</${listType}>`;
    listType = null;
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.startsWith("```")) {
      if (inCode) {
        html += `<pre><code class="language-${escapeHtml(codeLanguage)}">${escapeHtml(code.join("\n"))}</code></pre>`;
        code = [];
        codeLanguage = "";
        inCode = false;
      } else {
        closeList();
        inCode = true;
        codeLanguage = line.slice(3).trim();
      }
      continue;
    }
    if (inCode) {
      code.push(line);
      continue;
    }

    if (!line.trim()) {
      closeList();
      if (tableRows) {
        html += renderTable(tableRows);
        tableRows = null;
      }
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      const title = heading[2].replace(/\*\*/g, "");
      html += `<h${level}>${inline(title)}</h${level}>`;
      continue;
    }

    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      closeList();
      const imagePath = path.resolve(path.dirname(path.join(manualRoot, sourceFile)), image[2]);
      const uri = imageDataUri(imagePath);
      if (uri) html += `<figure><img src="${uri}" alt="${escapeHtml(image[1])}"><figcaption>${inline(image[1])}</figcaption></figure>`;
      continue;
    }

    if (line.includes("|") && line.trim().startsWith("|")) {
      if (!tableRows) tableRows = [];
      if (/^\|\s*:?-+:?\s*\|/.test(line)) continue;
      tableRows.push(line.split("|").slice(1, -1).map(cell => cell.trim()));
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    if (unordered) {
      if (listType !== "ul") {
        closeList();
        html += "<ul>";
        listType = "ul";
      }
      html += `<li>${inline(unordered[1])}</li>`;
      continue;
    }

    const ordered = line.match(/^(\d+)\.\s+(.+)$/);
    if (ordered) {
      if (listType !== "ol") {
        closeList();
        html += "<ol>";
        listType = "ol";
      }
      html += `<li>${inline(ordered[2])}</li>`;
      continue;
    }

    closeList();
    if (line.startsWith("> ")) {
      html += `<aside>${inline(line.slice(2))}</aside>`;
    } else {
      html += `<p>${inline(line)}</p>`;
    }
  }
  closeList();
  if (tableRows) html += renderTable(tableRows);
  return html;
}

function renderTable(rows) {
  if (!rows.length) return "";
  let html = "<table><thead><tr>";
  for (const cell of rows[0]) html += `<th>${inline(cell)}</th>`;
  html += "</tr></thead><tbody>";
  for (const row of rows.slice(1)) {
    html += "<tr>";
    for (const cell of row) html += `<td>${inline(cell)}</td>`;
    html += "</tr>";
  }
  return html + "</tbody></table>";
}

async function main() {
  const bannerPath = path.join(manualRoot, "images/gamecanvas-banner.png");
  const bannerUri = imageDataUri(bannerPath);

  const toc = chapters.map(([, title]) =>
    `<li>${escapeHtml(title)}</li>`).join("");

  let body = "";
  for (const [file, title] of chapters) {
    const markdownPath = path.join(manualRoot, file);
    const markdown = fs.readFileSync(markdownPath, "utf8");
    body += `<section class="chapter"><h1>${escapeHtml(title)}</h1>`;
    body += markdownToHtml(markdown.replace(/^# [^\n]+\n/, ""), file);
    body += "</section>";
  }

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@page { size: A4; margin: 16mm 15mm 18mm; }
body { margin: 0; color: #201d2d; font: 10.5pt/1.55 Arial, sans-serif; }
.cover { height: 250mm; box-sizing: border-box; padding-top: 35mm; text-align: center; page-break-after: always; }
.cover img { max-width: 150mm; max-height: 150mm; object-fit: contain; }
.cover h1 { margin: 15mm 0 3mm; color: #241b5a; font-size: 30pt; }
.cover p { color: #625d78; font-size: 14pt; }
.toc { page-break-after: always; }
.toc h1 { color: #241b5a; border-bottom: 3px solid #ffb347; padding-bottom: 3mm; }
.toc ol { columns: 2; column-gap: 12mm; }
.toc li { margin: 2mm 0; }
.chapter { page-break-before: always; }
.chapter > h1 { color: #241b5a; font-size: 24pt; border-bottom: 3px solid #ffb347; padding-bottom: 3mm; }
h2 { color: #3d327c; margin-top: 8mm; }
h3 { color: #4c4475; }
p { orphans: 3; widows: 3; }
table { width: 100%; border-collapse: collapse; margin: 5mm 0; font-size: 9pt; }
th { background: #241b5a; color: white; }
th, td { border: 1px solid #c9c5d8; padding: 2mm; text-align: left; vertical-align: top; }
tbody tr:nth-child(even) { background: #f5f3fb; }
pre { background: #171329; color: #f5f2ff; padding: 4mm; border-radius: 2mm; white-space: pre-wrap; font-size: 8.5pt; }
code { font-family: Consolas, monospace; }
p code, li code { background: #eeeafa; color: #352a73; padding: 0.2mm 1mm; border-radius: 1mm; }
figure { margin: 5mm 0; text-align: center; page-break-inside: avoid; }
figure img { max-width: 100%; max-height: 125mm; border: 1px solid #d2cede; }
figcaption { margin-top: 2mm; color: #625d78; font-size: 9pt; }
aside { border-left: 4px solid #ffb347; background: #fff8ea; padding: 3mm 4mm; }
ul, ol { padding-left: 7mm; }
</style></head><body>
<section class="cover">${bannerUri ? `<img src="${bannerUri}" alt="GameCanvas">` : ""}<h1>GameCanvas User Manual</h1><p>ZX Spectrum Next game creation</p></section>
<section class="toc"><h1>Contents</h1><ol>${toc}</ol></section>
${body}
</body></html>`;

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  await page.pdf({
    path: output,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: "16mm", right: "15mm", bottom: "18mm", left: "15mm" }
  });
  await browser.close();
  console.log(output);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
