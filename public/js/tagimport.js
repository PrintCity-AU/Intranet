// Reading a test and tag contractor's report (CSV or Excel) and turning it into items with test history.
// No DOM in this file, so the same code runs in the browser and in the Node tests (test/tagimport.mjs).
import { RESOURCES, TESTTAG_ENV } from './schema.js';

export const KINDS = RESOURCES.testtag_items.fields.find((f) => f.k === 'kind').options;

// ---- CSV --------------------------------------------------------------------
// RFC 4180 style: quoted fields, doubled quotes, commas or newlines inside quotes. Also handles tab and
// semicolon separated files, which some tester software and European Excel installs produce.
export function parseCsv(text) {
  text = String(text).replace(/^﻿/, '');
  const firstLine = text.split(/\r?\n/, 1)[0];
  const count = (ch) => firstLine.split(ch).length - 1;
  const sep = [',', '\t', ';'].sort((a, b) => count(b) - count(a))[0];
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"' && cell === '') quoted = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.map((r) => r.map((s) => s.trim()));
}

// ---- XLSX -------------------------------------------------------------------
// An .xlsx file is a zip of XML files. Browsers (and Node 18+) can inflate zip entries with
// DecompressionStream, so no spreadsheet library is needed. Returns [{ name, rows }] for each sheet.
async function unzip(buf) {
  const bytes = new Uint8Array(buf);
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('This file is not a valid Excel (.xlsx) file.');
  const n = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const dec = new TextDecoder();
  const files = {};
  for (let k = 0; k < n; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true);
    const nameLen = dv.getUint16(p + 28, true), extraLen = dv.getUint16(p + 30, true), commentLen = dv.getUint16(p + 32, true);
    const local = dv.getUint32(p + 42, true);
    const name = dec.decode(bytes.subarray(p + 46, p + 46 + nameLen));
    p += 46 + nameLen + extraLen + commentLen;
    if (!/\.(xml|rels)$/.test(name)) continue;
    const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
    const data = bytes.subarray(start, start + size);
    files[name] = async () => {
      if (method === 0) return dec.decode(data);
      if (method !== 8) throw new Error('This Excel file uses compression the browser cannot read. Save it again as .xlsx or CSV.');
      const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Response(stream).text();
    };
  }
  return files;
}
const xmlText = (s) => s.replace(/<[^>]+>/g, '').replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-f]+);/gi, (m, e) =>
  ({ lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" }[e.toLowerCase()] ?? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10))));
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const colIndex = (ref) => { let n = 0; for (const ch of ref.replace(/\d+/g, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };

export async function parseXlsx(buf) {
  const files = await unzip(buf);
  if (!files['xl/workbook.xml']) throw new Error('This file is not a valid Excel (.xlsx) file.');
  const shared = files['xl/sharedStrings.xml'] ? [...(await files['xl/sharedStrings.xml']()).matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map((m) => xmlText([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''))) : [];
  // Which number formats are dates, so date cells come back as dates and not Excel serial numbers.
  const dateStyles = new Set();
  if (files['xl/styles.xml']) {
    const styles = await files['xl/styles.xml']();
    const custom = Object.fromEntries([...styles.matchAll(/<numFmt\b[^>]*>/g)].map((m) => [attr(m[0], 'numFmtId'), attr(m[0], 'formatCode') || '']));
    const xfs = (styles.match(/<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/) || [])[1] || '';
    [...xfs.matchAll(/<xf\b[^>]*>/g)].forEach((m, i) => {
      const id = Number(attr(m[0], 'numFmtId'));
      const code = custom[id] || '';
      if ((id >= 14 && id <= 22) || (id >= 45 && id <= 47) || /[dy]/i.test(code.replace(/\[[^\]]*\]|"[^"]*"/g, ''))) dateStyles.add(i);
    });
  }
  const wb = await files['xl/workbook.xml']();
  const rels = files['xl/_rels/workbook.xml.rels'] ? await files['xl/_rels/workbook.xml.rels']() : '';
  const target = Object.fromEntries([...rels.matchAll(/<Relationship\b[^>]*>/g)].map((m) => [attr(m[0], 'Id'), attr(m[0], 'Target')]));
  const sheets = [];
  for (const [i, m] of [...wb.matchAll(/<sheet\b[^>]*>/g)].entries()) {
    let path = target[attr(m[0], 'r:id')] || `worksheets/sheet${i + 1}.xml`;
    path = path.startsWith('/') ? path.slice(1) : 'xl/' + path.replace(/^\.\//, '');
    if (!files[path]) continue;
    const xml = await files[path]();
    const rows = [];
    for (const r of xml.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>/g)) {
      const row = [];
      for (const c of r[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const head = c[1], body = c[2] || '';
        const ref = attr(' ' + head, 'r');
        const idx = ref ? colIndex(ref) : row.length;
        const t = attr(' ' + head, 't'), s = Number(attr(' ' + head, 's'));
        const v = (body.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
        let val = '';
        if (t === 's') val = shared[Number(v)] ?? '';
        else if (t === 'inlineStr') val = xmlText((body.match(/<is>([\s\S]*?)<\/is>/) || [])[1] || '');
        else if (t === 'b') val = v === '1' ? 'TRUE' : 'FALSE';
        else if (v !== undefined) val = t === 'str' || t === 'e' ? xmlText(v) : dateStyles.has(s) && !isNaN(v) ? excelDate(Number(v)) : v;
        row[idx] = String(val).trim();
      }
      const at = Number(attr(r[1], 'r')) - 1;
      rows[Number.isInteger(at) && at >= 0 ? at : rows.length] = Array.from(row, (x) => x ?? '');
    }
    sheets.push({ name: xmlText(attr(m[0], 'name') || `Sheet ${i + 1}`), rows: Array.from(rows, (x) => x ?? []) });
  }
  return sheets;
}

// Reads a File/Blob by its name. Returns [{ name, rows }].
export async function readTable(file) {
  const name = (file.name || '').toLowerCase();
  if (/\.(xlsx|xlsm)$/.test(name)) return parseXlsx(await file.arrayBuffer());
  if (/\.(csv|txt|tsv)$/.test(name) || file.type === 'text/csv') return [{ name: 'CSV', rows: parseCsv(await file.text()) }];
  if (/\.xls$/.test(name)) throw new Error('This is an old-style Excel file (.xls). Open it in Excel and use Save As, Excel Workbook (.xlsx) or CSV, then import that.');
  if (/\.pdf$/.test(name)) throw new Error('PDF reports cannot be imported directly. Ask your test and tag contractor for the Excel or CSV version of the report (most tagging software can export one).');
  throw new Error('Choose a CSV or Excel (.xlsx) file.');
}

// ---- Values -------------------------------------------------------------------
const pad = (n) => String(n).padStart(2, '0');
export function excelDate(serial) {
  // Excel counts days from 30 Dec 1899 (including its fake 29 Feb 1900).
  const d = new Date(Date.UTC(1899, 11, 30) + Math.round(serial) * 86400000);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const validDate = (y, m, d) => {
  if (y < 100) y += 2000;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return y >= 1990 && y <= 2100 && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? `${y}-${pad(m)}-${pad(d)}` : null;
};
// Australian reports write dates day first, so 03/04/2026 is 3 April. Returns YYYY-MM-DD, '' for blank, or null if unreadable.
export function parseDate(v) {
  const s = String(v ?? '').trim();
  if (!s || /^(n\/?a|-+|none|nil)$/i.test(s)) return '';
  let m;
  if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T].*)?$/))) return validDate(+m[1], +m[2], +m[3]);
  if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2}|\d{4})(?:\s.*)?$/))) return validDate(+m[3], +m[2], +m[1]);
  if ((m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?[-\s/.]+([a-z]{3,9})\.?[-\s/.,]+(\d{2}|\d{4})$/i)) && MONTHS.includes(m[2].slice(0, 3).toLowerCase())) return validDate(+m[3], MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1, +m[1]);
  if ((m = s.match(/^([a-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/i)) && MONTHS.includes(m[1].slice(0, 3).toLowerCase())) return validDate(+m[3], MONTHS.indexOf(m[1].slice(0, 3).toLowerCase()) + 1, +m[2]);
  if (/^\d{5}(\.\d+)?$/.test(s) && +s > 32874 && +s < 73051) return excelDate(+s); // a date cell Excel exported as a number
  return null;
}
// Pass or Fail, or null if the word is not recognised.
export function parseResult(v) {
  const s = String(v ?? '').trim().toLowerCase().replace(/[.!]/g, '');
  if (!s) return '';
  if (/^(pass|passed|p|ok|yes|y|tagged|compliant|serviceable|tested|✓|✔|green)$/.test(s) || /^pass\b/.test(s)) return 'Pass';
  if (/^(fail|failed|f|no|n|x|✗|✘|red|reject|rejected|removed|out of service|unserviceable|non-compliant|not compliant|danger tag|danger tagged)$/.test(s) || /^fail\b/.test(s)) return 'Fail';
  return null;
}
// "6 months", "6", "12M", "1 year", "5 yrs", "3-monthly", "annual". Returns months, '' for blank, or null.
export function parseInterval(v) {
  const s = String(v ?? '').trim().toLowerCase();
  if (!s) return '';
  if (/^(annual|annually|yearly)$/.test(s)) return 12;
  if (/^(quarterly)$/.test(s)) return 3;
  if (/^(six[- ]?monthly|half[- ]?yearly|biannual)$/.test(s)) return 6;
  const m = s.match(/^(\d+(?:\.\d+)?)\s*[- ]?\s*(m|mo|mth|mths|month|months|monthly|y|yr|yrs|year|years|yearly)?$/);
  if (!m) return null;
  const n = Number(m[1]);
  return Math.round(m[2] && m[2].startsWith('y') ? n * 12 : n) || null;
}
export function guessKind(...texts) {
  const s = texts.filter(Boolean).join(' ').toLowerCase();
  const exact = KINDS.find((k) => k.toLowerCase() === s.trim());
  if (exact) return exact;
  if (/\brcd\b|safety switch|residual current/.test(s)) return 'RCD (safety switch)';
  if (/extinguisher|fire blanket/.test(s)) return 'Fire extinguisher';
  if (/first aid/.test(s)) return 'First aid kit';
  if (/emergency light|exit light|exit sign/.test(s)) return 'Emergency lighting';
  if (/ladder/.test(s)) return 'Ladder';
  if (/extension|\blead\b|\bcord\b|power ?board|powerboard|double adapt|piggy|\bepod\b|outlet device|multi.?board/.test(s)) return 'Extension lead / power board';
  return '';
}
export function envFor(months) {
  const hit = Object.entries(TESTTAG_ENV).find(([, n]) => n === months);
  return hit ? hit[0] : 'Custom';
}
// Same rule as the server (src/api.js): 31 Aug + 6 months is the last day of Feb.
export function addMonths(dateStr, months) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + Number(months), d));
  if (dt.getUTCDate() !== d) dt.setUTCDate(0);
  return dt.toISOString().slice(0, 10);
}
export function monthsBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((y2 - y1) * 12 + (m2 - m1) + (d2 - d1) / 30);
}

// ---- Column matching ---------------------------------------------------------
// The fields a column can go into. "notes" can take several columns; each is added as "Heading: value".
export const TARGETS = [
  { k: 'asset_no', label: 'Tag / asset number', words: ['tag no', 'tag number', 'tag #', 'tag', 'tag id', 'asset no', 'asset number', 'asset', 'asset id', 'asset #', 'barcode', 'item no', 'item number', 'equipment id', 'id no', 'id', 'unit id', 'appliance id', 'label', 'test tag'] },
  { k: 'name', label: 'Item description', words: ['description', 'item description', 'appliance description', 'equipment description', 'item', 'appliance', 'equipment', 'name', 'item name', 'appliance name', 'asset description', 'desc'] },
  { k: 'kind', label: 'Kind of item', words: ['kind', 'category', 'equipment type', 'appliance type', 'asset type', 'item type', 'type'] },
  { k: 'location', label: 'Location', words: ['location', 'area', 'room', 'site', 'department', 'dept', 'section', 'building', 'level', 'position', 'zone'] },
  { k: 'tested_on', label: 'Date tested', words: ['test date', 'date tested', 'tested', 'date of test', 'tested on', 'inspection date', 'date inspected', 'last test', 'last tested', 'last test date', 'date'] },
  { k: 'result', label: 'Result (pass or fail)', words: ['result', 'test result', 'overall result', 'outcome', 'pass/fail', 'pass / fail', 'pass fail', 'status', 'overall', 'p/f'] },
  { k: 'tested_by', label: 'Tested by', words: ['tested by', 'tester', 'technician', 'inspector', 'inspected by', 'electrician', 'operator', 'tester name', 'test officer'] },
  { k: 'next_due', label: 'Next test due', words: ['next test', 'next test date', 'next due', 'next due date', 'retest date', 're-test date', 'retest', 're-test', 'due date', 'due', 'next inspection', 'next test due', 'expiry', 'expiry date', 'expires'] },
  { k: 'interval', label: 'Test frequency', words: ['frequency', 'interval', 'test interval', 'test frequency', 'retest period', 're-test period', 'retest interval', 'period', 'test period', 'months'] },
  { k: 'notes', label: 'Add to notes', multi: true, words: ['notes', 'note', 'comments', 'comment', 'remarks', 'remark', 'make', 'brand', 'manufacturer', 'model', 'serial', 'serial no', 'serial number', 'class', 'repairs', 'action', 'action taken', 'reason', 'fail reason', 'failure reason', 'defect', 'defects'] },
];
const norm = (s) => String(s ?? '').toLowerCase().replace(/[_\s]+/g, ' ').replace(/[.:]/g, '').trim();
function scoreHeader(h) {
  const n = norm(h);
  for (const t of TARGETS) {
    if (t.words.includes(n)) return { k: t.k, score: 3 };
  }
  for (const t of TARGETS) {
    if (t.words.some((w) => w.length > 3 && (n.startsWith(w + ' ') || n.endsWith(' ' + w)))) return { k: t.k, score: 1 };
  }
  return null;
}
// The header is the row near the top that looks most like column headings.
export function findHeaderRow(rows) {
  let best = 0, bestScore = -1;
  for (let i = 0; i < Math.min(rows.length, 25); i++) {
    const cells = (rows[i] || []).filter((c) => String(c).trim());
    const score = cells.reduce((s, c) => s + (scoreHeader(c)?.score || 0), 0) * 10 + cells.length;
    if (cells.length >= 2 && score > bestScore) { best = i; bestScore = score; }
  }
  return best;
}
// One target per column ('' = ignore). Each target except notes is used once, by the best-scoring column.
export function guessMapping(headers) {
  const scored = headers.map((h, i) => ({ i, hit: scoreHeader(h) })).filter((x) => x.hit).sort((a, b) => b.hit.score - a.hit.score || a.i - b.i);
  const map = headers.map(() => '');
  const used = new Set();
  for (const { i, hit } of scored) {
    if (used.has(hit.k) && hit.k !== 'notes') continue;
    map[i] = hit.k; used.add(hit.k);
  }
  return map;
}

// ---- Rows to items -------------------------------------------------------------
export const itemKey = (it) => (it.asset_no ? 'tag:' + norm(it.asset_no) : 'name:' + norm(it.name) + '|' + norm(it.location));

// Turns sheet rows into items, each with its tests. Rows with the same tag number are the same item
// (a report with history lists one row per test). Returns { items, errors } where errors are per row.
export function buildItems(rows, headerRow, mapping, { defaultTester = '', defaultEnv = Object.keys(TESTTAG_ENV)[0], today = '' } = {}) {
  const headers = rows[headerRow] || [];
  const errors = [];
  const byKey = new Map();
  for (let r = headerRow + 1; r < rows.length; r++) {
    const row = rows[r] || [];
    if (!row.some((c) => String(c ?? '').trim())) continue;
    const get = (k) => { const i = mapping.indexOf(k); return i < 0 ? '' : String(row[i] ?? '').trim(); };
    const line = r + 1;
    const problems = [];
    const asset_no = get('asset_no').slice(0, 100);
    const kindRaw = get('kind');
    let name = get('name').slice(0, 300) || kindRaw;
    if (!name && asset_no) name = `Item ${asset_no}`;
    if (!name && !asset_no) { errors.push({ line, msg: 'No description or tag number, so this row was skipped.', skip: true }); continue; }
    const tested_on = parseDate(get('tested_on'));
    const result = parseResult(get('result'));
    const next_due = parseDate(get('next_due'));
    const interval = parseInterval(get('interval'));
    if (tested_on === null) problems.push(`the test date "${get('tested_on')}" is not a date`);
    if (result === null) problems.push(`the result "${get('result')}" is not pass or fail`);
    if (next_due === null) problems.push(`the next due date "${get('next_due')}" is not a date`);
    if (interval === null) problems.push(`the test frequency "${get('interval')}" is not a number of months or years`);
    if (tested_on && today && tested_on > today) problems.push(`the test date ${tested_on} is in the future`);
    if (!tested_on && result) problems.push('there is a result but no test date');
    if (problems.length) { errors.push({ line, msg: 'Row skipped: ' + problems.join('; ') + '.' }); continue; }
    const notes = mapping.map((k, i) => (k === 'notes' && String(row[i] ?? '').trim() ? `${headers[i] || 'Note'}: ${String(row[i]).trim()}` : null)).filter(Boolean).join('; ');
    const base = { asset_no: asset_no || null, name, kind: guessKind(kindRaw) || guessKind(name) || KINDS[0], location: get('location').slice(0, 200) || null };
    const key = itemKey(base);
    let it = byKey.get(key);
    if (!it) { it = { ...base, key, lines: [], tests: [], next_due: null, interval_months: null, notes: null }; byKey.set(key, it); }
    it.lines.push(line);
    if (!it.location && base.location) it.location = base.location;
    if (tested_on) {
      if (it.tests.some((t) => t.tested_on === tested_on)) errors.push({ line, msg: `Same tag and test date as an earlier row, so it was counted once.`, dup: true });
      else it.tests.push({ tested_on, result: result || 'Pass', tested_by: (get('tested_by') || defaultTester).slice(0, 200), notes: notes || null, next_due: next_due || null, interval: interval || null, line });
    } else if (notes) it.notes = [it.notes, notes].filter(Boolean).join('; ');
    if (!tested_on && next_due) it.next_due = next_due;
    if (!tested_on && interval) it.interval_months = interval;
  }
  const items = [...byKey.values()];
  for (const it of items) {
    it.tests.sort((a, b) => a.tested_on.localeCompare(b.tested_on));
    const latest = it.tests[it.tests.length - 1];
    if (latest) {
      if (latest.next_due) it.next_due = latest.next_due;
      if (latest.interval) it.interval_months = latest.interval;
      else if (latest.next_due && latest.next_due > latest.tested_on && !it.interval_months) it.interval_months = monthsBetween(latest.tested_on, latest.next_due);
    }
    it.environment = it.interval_months ? envFor(it.interval_months) : defaultEnv;
    if (!it.interval_months) it.interval_months = TESTTAG_ENV[it.environment] ?? null;
    if (latest && !latest.next_due && it.interval_months) it.next_due = addMonths(latest.tested_on, it.interval_months);
    const noTester = it.tests.filter((t) => !t.tested_by);
    if (noTester.length) errors.push({ line: noTester[0].line, msg: `No tester name for ${it.asset_no || it.name}. Fill in "Tested by" above for rows without one.`, needsTester: true });
    for (const t of it.tests) { delete t.interval; }
  }
  return { items, errors };
}

// Compares items from the file with what is already in the register, for the preview.
// existingItems: testtag_items rows. existingTests: testtag_tests rows.
export function compare(items, existingItems, existingTests) {
  const byKey = new Map();
  for (const e of existingItems) { const k = itemKey(e); if (!byKey.has(k)) byKey.set(k, e); }
  const testsBy = new Map();
  for (const t of existingTests) { if (!testsBy.has(t.item_id)) testsBy.set(t.item_id, new Set()); testsBy.get(t.item_id).add(t.tested_on); }
  return items.map((it) => {
    const match = byKey.get(it.key);
    const had = match ? testsBy.get(match.id) || new Set() : new Set();
    const newTests = it.tests.filter((t) => !had.has(t.tested_on));
    const status = !match ? 'new' : newTests.length ? 'update' : 'same';
    return { ...it, match, newTests, status };
  });
}
