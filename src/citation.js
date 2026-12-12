/* Citation formatters for the "Cite" dialog. */

const MONTHS = { Jan: "jan", Feb: "feb", Mar: "mar", Apr: "apr", May: "may", Jun: "jun", Jul: "jul", Aug: "aug", Sep: "sep", Oct: "oct", Nov: "nov", Dec: "dec" };

/* IEEE reference style. */
export function ieee(p) {
  const parts = [];
  if (p.type === "conference") {
    parts.push(`in Proc. ${p.venue}, ${p.year}`);
    if (p.pages) parts.push(`pp. ${p.pages}`);
  } else {
    parts.push(p.venue);
    if (p.volume) parts.push(`vol. ${p.volume}`);
    if (p.number) parts.push(`no. ${p.number}`);
    if (p.pages) parts.push(`pp. ${p.pages}`);
    parts.push(`${p.month ? `${p.month}. ` : ""}${p.year}`);
  }
  let out = `${p.authors}, "${p.title}," ${parts.join(", ")}`;
  if (p.doi) out += `, doi: ${p.doi}`;
  return out + ".";
}

const tex = (s) => s.replace(/&/g, "\\&").replace(/–/g, "--");

/* BibTeX entry. */
export function bibtex(p) {
  const family = p.authorsFull[0].split(" ").pop().toLowerCase().replace(/[^a-z]/g, "");
  const word = p.title.split(/[\s:]+/)[0].toLowerCase().replace(/[^a-z0-9]/g, "");
  const key = `${family}${p.year}${word}`;
  const isConf = p.type === "conference";
  const fields = [
    ["author", p.authorsFull.join(" and ")],
    ["title", tex(p.title)],
    [isConf ? "booktitle" : "journal", tex(p.venue)],
    ["year", String(p.year)],
    ["volume", p.volume],
    ["number", p.number],
    ["pages", p.pages && tex(p.pages)],
    ["doi", p.doi],
  ].filter(([, v]) => v);
  const lines = fields.map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`);
  if (p.month && MONTHS[p.month]) lines.push(`  ${"month".padEnd(9)} = ${MONTHS[p.month]}`);
  return `@${isConf ? "inproceedings" : "article"}{${key},\n${lines.join(",\n")}\n}`;
}
