// Plugin readmes (GitHub-style Markdown from the plugins repo) to HTML: headings, paragraphs, lists
// with wrapped lines and one level of nesting, fenced code, tables, quotes, and inline code, bold,
// italics and links. Everything is escaped first; only http(s) and mailto links survive, images
// are dropped (readmes link them relative to the repo).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function inline(s: string) {
  const codes: string[] = [];
  return esc(s)
    .replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) =>
      /^(https?:|mailto:)/.test(href) ? `<a href="${href}" target="_blank" rel="noopener">${text}</a>` : text,
    )
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])[*_]([^*_\s][^*_]*?)[*_](?=[\s.,;:!?)]|$)/g, "$1<em>$2</em>")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[+i]}</code>`);
}

const LIST = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

export function readme(src: string, { dropTitle = true } = {}) {
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;
  if (dropTitle) {
    while (i < lines.length && !lines[i].trim()) i++;
    if (/^# /.test(lines[i] ?? "")) i++;
  }
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    // Fenced code.
    const fence = /^\s*(```|~~~)/.exec(line);
    if (fence) {
      const body: string[] = [];
      for (i++; i < lines.length && !lines[i].trimStart().startsWith(fence[1]); i++) body.push(lines[i]);
      i++;
      out.push(`<pre><code>${esc(body.join("\n"))}</code></pre>`);
      continue;
    }
    const h = /^(#{1,6})\s+(.*?)\s*#*$/.exec(line);
    if (h) {
      // The page's own title is the h1; readme headings start one level down.
      const level = Math.min(4, h[1].length + 1);
      out.push(`<h${level}>${inline(h[2])}</h${level}>`);
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[] = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i]);
      const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const [head, sep, ...body] = rows;
      if (sep && /^[\s|:-]+$/.test(sep)) {
        out.push(
          `<div class="table-wrap"><table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body
            .map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
            .join("")}</tbody></table></div>`,
        );
      } else out.push(`<p>${inline(rows.join(" "))}</p>`);
      continue;
    }
    if (line.startsWith(">")) {
      const body: string[] = [];
      for (; i < lines.length && lines[i].startsWith(">"); i++) body.push(lines[i].replace(/^>\s?/, ""));
      out.push(`<blockquote>${readme(body.join("\n"), { dropTitle: false })}</blockquote>`);
      continue;
    }
    const first = LIST.exec(line);
    if (first && first[1].length < 2) {
      const ordered = /\d/.test(first[2]);
      type Item = { text: string; children: { text: string; ordered: boolean }[] };
      const items: Item[] = [];
      while (i < lines.length) {
        const l = lines[i];
        if (!l.trim()) {
          // A blank line ends the list unless the list goes on after it.
          const next = lines[i + 1] ?? "";
          const m = LIST.exec(next);
          if (m && m[1].length < 2) {
            i++;
            continue;
          }
          if (/^\s{2,}\S/.test(next) && items.length) {
            i++;
            continue;
          }
          break;
        }
        const m = LIST.exec(l);
        if (m && m[1].length < 2) items.push({ text: m[3], children: [] });
        else if (m && items.length) items[items.length - 1].children.push({ text: m[3], ordered: /\d/.test(m[2]) });
        else if (/^\s+\S/.test(l) && items.length) {
          const last = items[items.length - 1];
          const child = last.children[last.children.length - 1];
          if (child) child.text += ` ${l.trim()}`;
          else last.text += ` ${l.trim()}`;
        } else break;
        i++;
      }
      const tag = ordered ? "ol" : "ul";
      out.push(
        `<${tag}>${items
          .map((it) => {
            const sub = it.children.length
              ? `<${it.children[0].ordered ? "ol" : "ul"}>${it.children.map((c) => `<li>${inline(c.text)}</li>`).join("")}</${it.children[0].ordered ? "ol" : "ul"}>`
              : "";
            return `<li>${inline(it.text)}${sub}</li>`;
          })
          .join("")}</${tag}>`,
      );
      continue;
    }
    if (/^\s*(?:-\s*){3,}$|^\s*(?:\*\s*){3,}$|^\s*(?:_\s*){3,}$/.test(line)) {
      out.push("<hr>");
      i++;
      continue;
    }
    const para: string[] = [];
    for (; i < lines.length && lines[i].trim() && !/^(#{1,6}\s|\||>|\s*(```|~~~))/.test(lines[i]) && !(LIST.exec(lines[i]) && para.length === 0); i++) {
      if (para.length && LIST.exec(lines[i])?.[1].length === 0) break;
      para.push(lines[i].trim());
    }
    if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    else i++;
  }
  return out.join("\n");
}
