// Builds public/data/un-numbers.json from the Emergency Response Guidebook 2024 (ERG2024) PDF.
//
//   node scripts/build-un-data.mjs path/to/ERG2024-Eng-Web-a.pdf
//
// Needs "pdftotext" (poppler-utils). The PDF is not kept in the repo; it is free from
// https://www.phmsa.dot.gov/training/hazmat/erg/emergency-response-guidebook-erg
// The page numbers below match ERG2024-Eng-Web-a.pdf (392 pages,
// sha256 180eb92e649d1ada7d2f39855da70d5742ff211d6863a8804ed2abb835c96e30). A new edition needs them checked.
//
// Licence: the guidebook's "Reproduction and resale" note lets it be reproduced without further permission.
// The only condition is that the participating governments' names and seals are not put on a copy
// that is not a complete, unmodified reproduction. So the output never names them.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const PDF = process.argv[2];
if (!PDF) { console.error('Usage: node scripts/build-un-data.mjs ERG2024-Eng-Web-a.pdf'); process.exit(1); }
const EXPECTED_SHA = '180eb92e649d1ada7d2f39855da70d5742ff211d6863a8804ed2abb835c96e30';
const sha = createHash('sha256').update(readFileSync(PDF)).digest('hex');
if (sha !== EXPECTED_SHA) console.warn(`Warning: this is not the PDF the page numbers were set for (sha256 ${sha}). Check the output carefully.`);

const PAGES = { yellow: [31, 89], guides: [154, 281], table1: [291, 335], table2: [337, 341], firstAid: [152, 152] };
const HALF = 196, PAGE_H = 549;

const text = (first, last, crop) => execFileSync('pdftotext', ['-layout', '-f', first, '-l', last,
  ...(crop ? ['-x', crop.x, '-y', 0, '-W', crop.w, '-H', PAGE_H] : []), PDF, '-'].map(String), { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
const pages = (first, last, crop) => { const out = []; for (let p = first; p <= last; p++) out.push(text(p, p, crop)); return out; };

// ---- Australian wording -----------------------------------------------------
// The guides are written for North America. Swap phone numbers and spelling, and drop Canada-only notes.
function localise(s) {
  return s
    .replace(/CALL 911\. Then call emergency response telephone number on shipping paper\. If shipping paper not available or no answer, refer to appropriate telephone number listed on the inside back cover\./i,
      'CALL 000 if anyone is hurt or there is a fire or large spill. Then call the emergency number on the SDS or product label.')
    .replace(/Call 911 or emergency medical service\./i, 'Call 000 for an ambulance.')
    .replace(/For further assistance, contact your local Poison Control Center\./i, 'For advice, call the Poisons Information Centre on 13 11 26 (24 hours).')
    .replace(/\b911\b/g, '000')
    .replace(/(\d[\d,./]*) (?:meters|meter) \([^)]*\)/g, '$1 metres')
    .replace(/(\d[\d,./]*) (?:km|kilometers) \([^)]*\)/g, '$1 km')
    .replace(/\(\d[\d,./]* (?:feet|ft|mile|miles|mi)\)/g, '')
    .replace(/\bmeters\b/g, 'metres').replace(/\b([Vv])apor(s?)\b/g, '$1apour$2')
    .replace(/\.(?=[A-Z])/g, '. ')
    .replace(/\s+/g, ' ').trim();
}

// ---- Yellow section: ID number, guide, name ---------------------------------
const names = new Map(); // un -> [{ n, g }]
for (const crop of [{ x: 0, w: HALF }, { x: HALF, w: HALF }]) {
  let cur = null;
  for (const page of pages(...PAGES.yellow, crop)) {
    for (const line of page.split('\n')) {
      const m = line.match(/^\s*(\d{4})\s+(\d{3})(P?)\s+(.+?)\s*$/);
      if (m) {
        cur = { un: m[1], g: m[2], p: !!m[3], n: m[4] };
        if (!names.has(cur.un)) names.set(cur.un, []);
        names.get(cur.un).push(cur);
      } else if (cur && /^\s{6,}\S/.test(line) && !/Page \d+|ERG 2024/.test(line)) {
        cur.n += (cur.n.endsWith('-') ? '' : ' ') + line.trim();
      } else if (!line.trim() || /^\s*(ID|No\.)\s/.test(line) || /Page \d+/.test(line)) cur = null;
    }
  }
}

// ---- Green tables: toxic by inhalation, and water-reactive ------------------
const ids = (first, last) => new Set([...pages(first, last).join('\n').matchAll(/^\s*(\d{4})\s+\d{3}P?\s/gm)].map((m) => m[1]));
const tih = ids(...PAGES.table1);
const water = new Set([...pages(...PAGES.table1).join('\n').matchAll(/^\s*(\d{4})\s+\d{3}P?\s+[^\n]*\(when spilled in water\)/gm)].map((m) => m[1]));
for (const id of ids(...PAGES.table2)) water.add(id);

// ---- Orange guides ------------------------------------------------------------
const TOP = { 'POTENTIAL HAZARDS': 'Potential hazards', 'PUBLIC SAFETY': 'Public safety', 'EMERGENCY RESPONSE': 'Emergency response' };
const SUB = { 'FIRE OR EXPLOSION': 'Fire or explosion', HEALTH: 'Health', 'PROTECTIVE CLOTHING': 'Protective clothing', EVACUATION: 'Evacuation',
  FIRE: 'Fire', 'SPILL OR LEAK': 'Spill or leak', 'FIRST AID': 'First aid' };

function parseFirstAid() {
  const lines = text(...PAGES.firstAid).split('\n');
  const items = [];
  for (const l of lines) {
    const t = l.trim();
    if (!t || /^GENERAL FIRST AID|^Page \d+|^ERG 2024|^Note:|^by trained/.test(t)) continue;
    if (/^•/.test(t)) items.push(t.replace(/^•\s*/, ''));
    else if (/^[–-]{2}/.test(t)) items.push('  ' + t.replace(/^[–-]+\s*/, ''));
    else if (items.length) items[items.length - 1] += ' ' + t;
  }
  return items.map((i) => (i.startsWith('  ') ? '- ' : '') + localise(i));
}
const GENERAL_FIRST_AID = parseFirstAid();

function parseGuide(pageTexts) {
  const lines = pageTexts.join('\n').split('\n');
  let no = null, titleParts = [];
  const sections = [];
  let sec = null, part = null, cols = null;
  const newPart = (h) => { part = { h, items: [] }; sec.parts.push(part); };
  for (const raw of lines) {
    const t = raw.trim();
    if (!t || /^Page \d+|ERG 2024|^Guides \(orange section\)|In Canada, an Emergency Response Assistance Plan|Please consult the shipping paper/.test(t)) continue;
    if (!sec) { // Heading block: "GUIDE   Flammable Liquids" then "128   (Water-Immiscible)"
      if (TOP[t]) { sec = { h: TOP[t], parts: [] }; sections.push(sec); newPart(''); continue; }
      const m = t.match(/^(?:GUIDE\b|(\d{3})P?\b)\s*(.*)$/);
      if (m?.[1]) no = m[1];
      titleParts.push(m ? m[2] : t);
      continue;
    }
    // Two subheadings side by side (guide 131, "Small Spill   Large Spill"): read the next lines as two columns.
    const two = raw.match(/^(\s*\S.*?\S)\s{5,}(\S.*)$/);
    if (two && /Spill|Fire/.test(two[1]) && /Spill|Fire/.test(two[2]) && !/[.•]/.test(raw)) { cols = { at: raw.indexOf(two[2]), left: [{ sub: two[1].trim() }], right: [{ sub: two[2].trim() }] }; continue; }
    if (cols && !TOP[t] && !SUB[t]) {
      for (const [side, txt] of [['left', raw.slice(0, cols.at)], ['right', raw.slice(cols.at)]]) {
        const c = txt.trim(); if (!c) continue;
        const list = cols[side];
        if (/^•/.test(c)) list.push(c.replace(/^•\s*/, '')); else if (typeof list[list.length - 1] === 'string') list[list.length - 1] += ' ' + c;
      }
      continue;
    }
    if (cols) { part.items.push(...cols.left, ...cols.right); cols = null; }
    if (TOP[t]) { sec = { h: TOP[t], parts: [] }; sections.push(sec); newPart(''); continue; }
    if (SUB[t]) { newPart(SUB[t]); continue; }
    if (t === '•') continue;
    if (/^Refer to the “General First Aid” section\.?$/.test(t)) { GENERAL_FIRST_AID.forEach((i) => part.items.push(i)); continue; }
    if (/^•/.test(t)) { part.items.push(t.replace(/^•\s*/, '')); continue; }
    if (/^CAUTION:/.test(t)) { part.items.push(t); continue; }
    // A subheading ("Small Fire", "CARGO Fire") starts at the margin; wrapped bullet text is indented.
    if (/^\s?[^\s•]/.test(raw) && /^[A-Z][^.]*[^.,]$/.test(t) && t.length < 75 && !/^(CAUTION|DO NOT|Note)\b/.test(t)) { part.items.push({ sub: t }); continue; }
    if (part.items.length && typeof part.items[part.items.length - 1] === 'string') part.items[part.items.length - 1] += (part.items[part.items.length - 1].endsWith('-') ? '' : ' ') + t;
    else part.items.push(t);
  }
  for (const s of sections) {
    s.parts = s.parts.filter((p) => p.items.length).map((p) => ({ h: p.h, items: p.items
      .filter((i) => !(typeof i === 'string' && /^Note: Basic Life Support/.test(i)))
      .map((i) => (typeof i === 'string' ? localise(i) : { sub: i.sub.replace(/^Specific First Aid:?$/, 'For this type of substance') })) }));
  }
  const title = titleParts.join(' ').replace(/\s+/g, ' ').replace(/\s*\d{3}\s*$/, '').trim();
  return { no, title, sections };
}

const guides = {};
for (let p = PAGES.guides[0]; p <= PAGES.guides[1]; p += 2) {
  const g = parseGuide([text(p, p), text(p + 1, p + 1).replace(/^[\s\S]*?(?=EMERGENCY RESPONSE)/, '')]);
  if (!g.no) throw new Error(`No guide number found on page ${p}`);
  if (/Intentionally left blank/.test(g.title)) continue; // Guides 121 and 167 are empty.
  guides[g.no] = { title: g.title, sections: g.sections };
}

// ---- Output -------------------------------------------------------------------
const un = {};
for (const [id, list] of [...names].sort()) {
  if (Number(id) >= 8000) continue; // 8000 and 9xxx are North American "NA" numbers, not UN numbers.
  const seen = new Set();
  const n = list.filter((x) => { const k = x.n + x.g; if (seen.has(k)) return false; seen.add(k); return true; })
    .map((x) => ({ n: x.n.replace(/\s+/g, ' '), g: x.g, ...(x.p ? { p: 1 } : {}) }));
  un[id] = { names: n, ...(tih.has(id) ? { tih: 1 } : {}), ...(water.has(id) ? { water: 1 } : {}) };
}
const missing = [...new Set(Object.values(un).flatMap((e) => e.names.map((x) => x.g)))].filter((g) => !guides[g]);
if (missing.length) throw new Error('Guides referenced but not parsed: ' + missing.join(', '));

const out = {
  source: 'Emergency Response Guidebook 2024 (ERG2024). Adapted for Australia: phone numbers, units and spelling changed; Canada-only notes removed.',
  built: new Date().toISOString().slice(0, 10),
  un, guides,
};
writeFileSync(new URL('../public/data/un-numbers.json', import.meta.url), JSON.stringify(out));
console.log(`${Object.keys(un).length} UN numbers, ${Object.values(un).reduce((a, e) => a + e.names.length, 0)} names, ${Object.keys(guides).length} guides, ${tih.size} toxic by inhalation, ${water.size} water-reactive`);
