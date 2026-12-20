// CarePath Design Audit — read-only Figma plugin
// Scans pages, frames, text labels and existing prototype interactions.
// It does NOT modify or auto-wire the design.
function safeName(node) {
  return (node && typeof node.name === "string") ? node.name : "";
}
function textOf(node) {
  if (!node) return "";
  if (node.type === "TEXT" && typeof node.characters === "string") return node.characters;
  return "";
}
function walk(node, pageName, out) {
  const item = {
    page: pageName,
    id: node.id,
    type: node.type,
    name: safeName(node),
    text: textOf(node),
    reactions: Array.isArray(node.reactions) ? node.reactions.length : 0
  };
  if (["FRAME", "COMPONENT", "COMPONENT_SET", "INSTANCE"].includes(node.type)) {
    out.frames.push(item);
  }
  if (item.text.trim()) out.texts.push(item);
  if (item.reactions > 0) out.interactions.push(item);
  if ("children" in node) {
    for (const child of node.children) walk(child, pageName, out);
  }
}
const report = { fileName: figma.root.name, pages: [], frames: [], texts: [], interactions: [] };
for (const page of figma.root.children) {
  report.pages.push(page.name);
  for (const child of page.children) walk(child, page.name, report);
}
const keywords = ["find care", "patient details", "my appointments", "cancel visit",
  "reschedule", "finding appointments", "saved successfully", "appointment cancelled",
  "continue", "confirm booking", "try again"];
const matches = report.texts.filter(x => keywords.some(k =>
  (x.text + " " + x.name).toLowerCase().includes(k)
));
const summary = {
  fileName: report.fileName,
  pages: report.pages,
  frameCount: report.frames.length,
  textNodeCount: report.texts.length,
  nodesWithExistingReactions: report.interactions.length,
  relevantTextMatches: matches
};
const payload = JSON.stringify({summary, frames: report.frames, interactions: report.interactions}, null, 2);
figma.showUI(`<html><head><style>
body{font:12px Inter,Arial,sans-serif;margin:16px;color:#17212b}
h2{font-size:16px;margin:0 0 8px}p{line-height:1.45;color:#4b5563}
button{background:#087f75;color:white;border:0;border-radius:6px;padding:9px 12px;cursor:pointer}
pre{white-space:pre-wrap;word-break:break-word;background:#f3f6f7;padding:10px;border-radius:6px;max-height:420px;overflow:auto}
small{color:#64748b}
</style></head><body>
<h2>CarePath Design Audit</h2>
<p>Read-only scan complete. This plugin does not edit or automatically connect prototype elements.</p>
<button id="copy">Copy audit report</button>
<pre id="out"></pre><small>Use the report to identify actual frame names and existing interactions before wiring.</small>
<script>
const report = ${JSON.stringify(payload)};
document.getElementById('out').textContent = report;
document.getElementById('copy').onclick = async () => {
  try { await parent.navigator.clipboard.writeText(report); document.getElementById('copy').textContent='Copied'; }
  catch(e) { document.getElementById('copy').textContent='Select and copy report'; }
};
</script></body></html>`, {width: 560, height: 650});
figma.notify("CarePath audit complete — no design changes made.");
