// PDF copies of records, for handing to SafeWork SA, insurers or auditors.
// Built in the browser with pdf-lib, so the server's CPU limit is never an issue and photos come from the
// same place the screen shows them. Every export is reported to the server's activity log first.
// This file is loaded only when someone asks for a PDF.
import { PDFDocument, StandardFonts, rgb } from '../vendor/pdf-lib.esm.min.js';
import { RESOURCES, PPE, riskRating, DECLARATION } from './schema.js';
import { $, api, esc, state, isManager, modal, run, toast } from './ui.js';

// ---- Which records can be exported, and how each one is summarised ---------
const name = (id) => (id ? state.users.find((u) => u.id === id)?.name || `Former staff member (user ${id})` : '');
const machine = (id) => (id ? state.machines.find((m) => m.id === id)?.name || `Removed machine (${id})` : '');
const yes = (v) => (v ? 'Yes' : 'No');
const risk = (l, c) => { const r = riskRating(l, c); return r ? `${r.label} (${r.score})` : ''; };

// prefix: record ID prefix. date: field used for the date range filter (null = no date filter).
// cols: [heading, value, relative width] for the register summary table.
// actions: the "Raised from" value used to find linked corrective actions.
export const PDF_TYPES = {
  hazards: { prefix: 'HAZ', date: 'occurred_at', actions: 'Hazard', cols: [['When', (r) => dt(r.occurred_at || r.created_at), 1.3], ['Type', (r) => r.type, 0.8], ['What', (r) => r.title, 2.4], ['Risk', (r) => risk(r.likelihood, r.consequence), 1], ['Reported by', (r) => name(r.reported_by), 1.2], ['Status', (r) => r.status, 0.8]] },
  incidents: { prefix: 'INC', date: 'occurred_at', actions: 'Incident', cols: [['When', (r) => dt(r.occurred_at), 1.3], ['Type', (r) => r.type, 1], ['What happened', (r) => r.title, 2.2], ['Person involved', (r) => r.person_involved, 1.2], ['Notifiable', (r) => (r.notifiable ? `Yes${r.regulator_notified_at ? ', notified ' + dt(r.regulator_notified_at) : ', NOT YET NOTIFIED'}` : 'No'), 1.2], ['Status', (r) => r.status, 0.8]] },
  actions: { prefix: 'CA', date: 'created_at', title: (r) => r.title, cols: [['Raised', (r) => d(r.created_at), 0.9], ['Action', (r) => r.title, 2.4], ['From', (r) => r.source_type, 0.9], ['Owner', (r) => name(r.assigned_to), 1.1], ['Due', (r) => d(r.due_date), 0.9], ['Status', (r) => r.status, 0.8], ['Completed', (r) => d(r.completed_at), 0.9]] },
  toolbox_talks: { prefix: 'TBT', date: 'held_on', actions: 'Toolbox talk', cols: [['Date', (r) => d(r.held_on), 1], ['Title', (r) => r.title, 3], ['Presented by', (r) => name(r.presenter_id), 1.4], ['Attended', (r, x) => String((x.attendance || []).filter((a) => a.talk_id === r.id).length), 0.8]] },
  risk_assessments: { prefix: 'RA', date: 'assessed_on', actions: 'Risk assessment', cols: [['Task or activity', (r) => r.title, 2.2], ['Type', (r) => r.category, 1.2], ['Before controls', (r) => risk(r.likelihood, r.consequence), 1], ['With controls', (r) => risk(r.residual_likelihood, r.residual_consequence), 1], ['Assessed', (r) => d(r.assessed_on), 0.9], ['Review by', (r) => d(r.review_date), 0.9], ['Status', (r) => r.status, 0.8]] },
  machine_service: { prefix: 'SVC', date: 'done_on', title: (r) => `${machine(r.machine_id)}: ${r.kind}`, cols: [['Date', (r) => d(r.done_on), 0.9], ['Machine', (r) => machine(r.machine_id), 1.6], ['Type', (r) => r.kind, 1.3], ['Done by', (r) => r.done_by, 1.5], ['Next due', (r) => d(r.next_due), 0.9]] },
  emergency_drills: { prefix: 'DRL', date: 'held_on', actions: 'Emergency drill', title: (r) => `${r.kind} drill, ${d(r.held_on)}`, cols: [['Date', (r) => d(r.held_on), 0.9], ['Type', (r) => r.kind, 1.2], ['Scenario', (r) => r.scenario, 2], ['Run by', (r) => name(r.warden_id), 1.1], ['People', (r) => r.people, 0.6], ['Minutes', (r) => r.minutes, 0.6], ['Problems found', (r) => r.issues, 2]] },
  noise_assessments: { prefix: 'NOI', date: 'assessed_on', actions: 'Noise assessment', title: (r) => r.area, cols: [['Date', (r) => d(r.assessed_on), 0.9], ['Area or task', (r) => r.area, 2], ['Machine', (r) => machine(r.machine_id), 1.3], ['LAeq,8h dB(A)', (r) => r.laeq, 0.9], ['Peak dB(C)', (r) => r.peak, 0.8], ['Over the standard', (r) => (r.laeq || r.peak ? yes(Number(r.laeq) >= 85 || Number(r.peak) >= 140) : ''), 0.9]] },
  hearing_tests: { prefix: 'HRG', date: 'tested_on', confidential: 'CONFIDENTIAL HEALTH RECORD', title: (r) => `Hearing test: ${name(r.user_id)}`, cols: [['Person', (r) => name(r.user_id), 1.4], ['Type', (r) => r.kind, 2], ['Tested', (r) => d(r.tested_on), 0.9], ['Result', (r) => r.result, 1.6], ['Next due', (r) => d(r.next_due), 0.9]] },
  concerns: { prefix: 'CON', date: 'created_at', confidential: 'CONFIDENTIAL', title: (r) => r.kind, cols: [['Raised', (r) => dt(r.created_at), 1.2], ['About', (r) => r.kind, 1.6], ['Raised by', (r) => name(r.reported_by), 1.3], ['Status', (r) => r.status, 0.8]] },
  testtag_items: { prefix: 'TT', date: 'last_tested', cols: [['Item', (r) => r.name, 1.8], ['Kind', (r) => r.kind, 1.4], ['Tag no.', (r) => r.asset_no, 0.8], ['Location', (r) => r.location, 1.1], ['Last tested', (r) => d(r.last_tested), 0.9], ['Result', (r) => r.last_result, 0.6], ['Next due', (r) => d(r.next_due), 0.9], ['Status', (r) => r.status, 1.1]] },
  chemicals: { prefix: 'CHM', date: null, cols: [['Product', (r) => r.name, 2], ['UN no.', (r) => r.un_number, 0.6], ['DG class', (r) => r.dg_class, 0.6], ['Hazardous', (r) => yes(r.hazardous), 0.7], ['Stored', (r) => r.location, 1.2], ['Quantity', (r) => r.quantity, 0.9], ['SDS issued', (r) => (r.sds ? d(r.sds_date) || 'Date not set' : 'NO SDS'), 0.9]] },
  licences: { prefix: 'LIC', date: null, title: (r) => `${r.type}: ${name(r.user_id)}`, cols: [['Person', (r) => name(r.user_id), 1.3], ['Type', (r) => r.type, 1.3], ['Number', (r) => r.licence_no, 1], ['Issued by', (r) => r.issuer, 1.1], ['Issued', (r) => d(r.issued), 0.9], ['Expires', (r) => d(r.expires), 0.9], ['Original sighted', (r) => yes(r.verified), 0.7]] },
  policies: { prefix: 'POL', date: null, cols: [['Policy', (r) => r.title, 2.4], ['Category', (r) => r.category, 1.3], ['Version', (r) => r.version, 0.6], ['Active', (r) => yes(r.active), 0.6], ['Next review', (r) => d(r.review_date), 0.9]] },
  pages: { prefix: 'HBK', date: null, cols: [['Title', (r) => r.title, 3], ['Category', (r) => r.category, 1.5], ['Last changed', (r) => d(r.updated_at), 1]] },
  machines: { prefix: 'MCH', date: null, cols: [['Machine', (r) => r.name, 2], ['Asset no.', (r) => r.asset_no, 0.8], ['Make and model', (r) => r.make_model, 1.6], ['Location', (r) => r.location, 1.1], ['Status', (r) => r.status, 1], ['Risk', (r) => r.risk_level, 0.6]] },
  training_modules: { prefix: 'MOD', date: null, cols: [['Module', (r) => r.title, 2.4], ['Machine', (r) => machine(r.machine_id) || 'General', 1.6], ['Version', (r) => r.version, 0.6], ['Questions', (r) => String((r.quiz || []).length), 0.7], ['Active', (r) => yes(r.active), 0.6]] },
  training_records: { prefix: 'TRN', date: 'quiz_passed_at', label: 'Training and competency record', plural: 'Training and competency records',
    cols: [['Person', (r) => name(r.user_id), 1.3], ['Module', (r, x) => x.modTitle(r.module_id), 2], ['Ver.', (r) => r.module_version || 1, 0.4], ['Quiz', (r) => `${r.quiz_score ?? ''}% ${d(r.quiz_passed_at)}`, 1], ['Status', (r) => r.state, 1], ['Signed off by', (r) => (r.signed_off_at ? `${name(r.signed_off_by)} ${d(r.signed_off_at)}` : ''), 1.4], ['Refresher due', (r) => d(r.expires_at), 0.9]] },
  prestart_checks: { prefix: 'PSC', date: 'created_at', label: 'Pre-start check', plural: 'Pre-start checks',
    cols: [['When', (r) => dt(r.created_at), 1.4], ['Machine', (r) => machine(r.machine_id), 1.8], ['Operator', (r) => name(r.user_id), 1.3], ['Result', (r) => (r.all_ok ? 'All OK' : 'FAULT FOUND'), 0.9], ['Notes', (r) => r.notes, 2.2]] },
};
const label = (resName) => PDF_TYPES[resName].label || RESOURCES[resName]?.label;
const plural = (resName) => PDF_TYPES[resName].plural || RESOURCES[resName]?.plural;
export const recordRef = (resName, rec) => `${PDF_TYPES[resName].prefix}-${String(rec.id).padStart(4, '0')}`;
const recordTitle = (resName, rec) => PDF_TYPES[resName].title?.(rec) || rec.title || rec.name || label(resName);

// ---- Dates. Everything is shown in Adelaide time, with the zone named. -----
const TZ = 'Australia/Adelaide';
const zoned = (s) => /(Z|[+-]\d\d:?\d\d)$/.test(s);
function d(s) {
  if (!s) return '';
  if (zoned(s)) return new Intl.DateTimeFormat('en-AU', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(s));
  const [y, m, day] = s.slice(0, 10).split('-').map(Number);
  if (!y) return s;
  return new Intl.DateTimeFormat('en-AU', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' }).format(Date.UTC(y, m - 1, day));
}
function dt(s) {
  if (!s) return '';
  if (zoned(s)) return new Intl.DateTimeFormat('en-AU', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(new Date(s));
  // A time typed into a form (no zone) is already Adelaide wall-clock time.
  const m = s.match(/^(\d{4})-(\d\d)-(\d\d)[T ](\d\d):(\d\d)/);
  if (!m) return d(s);
  return new Intl.DateTimeFormat('en-AU', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]));
}
// The Adelaide calendar day of a stored value, for date range filters.
export function dayOf(s) {
  if (!s) return '';
  return zoned(s) ? new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date(s)) : s.slice(0, 10);
}
const stamp = () => new Date().toISOString().slice(0, 10);

// ---- Page layout ---------------------------------------------------------------
const W = 595.28, H = 841.89, M = 42, CW = W - 2 * M; // A4 in points, 15 mm margins
const TOP = H - M - 58, BOTTOM = M + 30;
const hex = (h) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const C = { navy: hex('#062637'), text: hex('#1c2b36'), muted: hex('#5b6a74'), line: hex('#d3d6d6'), zebra: hex('#f3f5f6'), white: rgb(1, 1, 1), bad: hex('#b3261e'), tint: hex('#e6f4fb') };
const SWAP = { '✓': 'Yes', '✕': 'x', '…': '...', '→': '->', '←': '<-', '≥': '>=', '≤': '<=', '\t': '    ', ' ': ' ', ' ': ' ', ' ': ' ' };

class Writer {
  constructor(doc, fonts, meta) {
    Object.assign(this, { doc, fonts, meta, pages: [], page: null, y: 0 });
    this.charset = new Set(fonts.reg.getCharacterSet());
  }
  // Helvetica only covers Western European characters. Anything else becomes "?" rather than failing the export.
  clean(s) {
    return [...String(s ?? '').replace(/\r/g, '').normalize('NFC')].map((ch) => SWAP[ch] ?? (ch === '\n' || this.charset.has(ch.codePointAt(0)) ? ch : '?')).join('');
  }
  wrap(text, font, size, width) {
    const out = [];
    for (const para of this.clean(text).split('\n')) {
      let line = '';
      for (let word of para.split(/ +/)) {
        while (font.widthOfTextAtSize(word, size) > width && word.length > 1) {
          let i = word.length - 1;
          while (i > 1 && font.widthOfTextAtSize(word.slice(0, i), size) > width) i--;
          if (line) { out.push(line); line = ''; }
          out.push(word.slice(0, i)); word = word.slice(i);
        }
        const t = line ? `${line} ${word}` : word;
        if (line && font.widthOfTextAtSize(t, size) > width) { out.push(line); line = word; } else line = t;
      }
      out.push(line);
    }
    return out;
  }
  newPage() { this.page = this.doc.addPage([W, H]); this.pages.push(this.page); this.y = TOP; }
  ensure(h) { if (!this.page || this.y - h < BOTTOM) this.newPage(); }
  space(h) { this.y -= h; }
  draw(str, x, y, { size = 10, font = this.fonts.reg, color = C.text } = {}) { if (str) this.page.drawText(str, { x, y, size, font, color }); }

  text(str, { size = 10, font = this.fonts.reg, color = C.text, x = M, width = CW, gap = 4, bullet = null } = {}) {
    const lh = size * 1.35;
    const lines = this.wrap(str, font, size, width - (bullet ? 12 : 0));
    lines.forEach((ln, i) => {
      this.ensure(lh);
      if (bullet && i === 0) this.draw(bullet, x, this.y - size, { size, font: this.fonts.reg, color });
      this.draw(ln, x + (bullet ? 12 : 0), this.y - size, { size, font, color });
      this.y -= lh;
    });
    this.y -= gap;
  }
  kicker(str) { this.ensure(40); this.text(str.toUpperCase(), { size: 8, font: this.fonts.bold, color: C.muted, gap: 1 }); }
  title(str) { this.text(str, { size: 17, font: this.fonts.bold, color: C.navy, gap: 6 }); }
  section(str) {
    this.ensure(90); this.y -= 8;
    this.draw(this.clean(str), M, this.y - 11, { size: 11.5, font: this.fonts.bold, color: C.navy });
    this.y -= 16;
    this.page.drawLine({ start: { x: M, y: this.y }, end: { x: W - M, y: this.y }, thickness: 0.75, color: C.line });
    this.y -= 7;
  }
  subhead(str) { this.ensure(30); this.text(str, { size: 9, font: this.fonts.bold, color: C.muted, gap: 2 }); }
  note(str) { this.text(str, { size: 8.5, color: C.muted }); }

  // Label and value pairs in two columns. Blank values show as a dash so a reader can see the field was empty.
  fields(pairs, { labelW = 150, size = 9.5 } = {}) {
    const lh = size * 1.35;
    for (const [lab, val, opts = {}] of pairs) {
      const font = opts.bold ? this.fonts.bold : this.fonts.reg;
      const ll = this.wrap(lab, this.fonts.bold, size - 0.5, labelW - 10);
      const vl = this.wrap(val === null || val === undefined || val === '' ? '-' : String(val), font, size, CW - labelW);
      const n = Math.max(ll.length, vl.length);
      if (n * lh + 5 < TOP - BOTTOM) this.ensure(n * lh + 5);
      for (let i = 0; i < n; i++) {
        this.ensure(lh);
        if (ll[i]) this.draw(ll[i], M, this.y - size, { size: size - 0.5, font: this.fonts.bold, color: C.muted });
        if (vl[i]) this.draw(vl[i], M + labelW, this.y - size, { size, font, color: opts.color || C.text });
        this.y -= lh;
      }
      this.y -= 5;
    }
  }

  // A table that breaks across pages and repeats its heading row.
  table(cols, rows, { size = 8.5 } = {}) {
    if (!rows.length) { this.text('None recorded.', { size, color: C.muted, gap: 8 }); return; }
    const total = cols.reduce((s, c) => s + (c[2] || 1), 0);
    const widths = cols.map((c) => ((c[2] || 1) / total) * CW);
    const pad = 4, lh = size * 1.3;
    const maxLines = Math.floor((TOP - BOTTOM - 40) / lh);
    const cellLines = (cells, font) => cells.map((v, j) => {
      const ls = this.wrap(v === null || v === undefined ? '' : String(v), font, size, widths[j] - 2 * pad);
      return ls.length > maxLines ? [...ls.slice(0, maxLines - 1), '...'] : ls;
    });
    const head = cellLines(cols.map((c) => c[0]), this.fonts.bold);
    const headH = Math.max(...head.map((l) => l.length)) * lh + 2 * pad;
    const drawRow = (lines, h, { font = this.fonts.reg, fill = null, color = C.text } = {}) => {
      if (fill) this.page.drawRectangle({ x: M, y: this.y - h, width: CW, height: h, color: fill });
      let x = M;
      lines.forEach((ls, j) => { ls.forEach((ln, k) => this.draw(ln, x + pad, this.y - pad - size - k * lh + 1.5, { size, font, color })); x += widths[j]; });
      this.y -= h;
    };
    const header = () => drawRow(head, headH, { font: this.fonts.bold, fill: C.navy, color: C.white });
    const body = rows.map((r) => cellLines(r, this.fonts.reg));
    this.ensure(headH + (body[0] ? Math.max(...body[0].map((l) => l.length)) * lh + 2 * pad : 0));
    header();
    body.forEach((lines, i) => {
      const h = Math.max(1, ...lines.map((l) => l.length)) * lh + 2 * pad;
      if (this.y - h < BOTTOM) { this.newPage(); header(); }
      drawRow(lines, h, { fill: i % 2 ? C.zebra : null });
      this.page.drawLine({ start: { x: M, y: this.y }, end: { x: W - M, y: this.y }, thickness: 0.4, color: C.line });
    });
    this.y -= 8;
  }

  // Simple Markdown, matching what the intranet shows: headings, bullets, numbered steps and warning boxes.
  markdown(src) {
    const inline = (t) => t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[\s(])\*(.+?)\*/g, '$1$2')
      .replace(/\[([^\]]+)\]\((\/api\/files\/(\d+))\)/g, '$1 (attached file $3)').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');
    for (const raw of String(src || '').split(/\r?\n/)) {
      const line = raw.trimEnd();
      let m;
      if (!line.trim()) { this.y -= 3; continue; }
      if ((m = line.match(/^(#{1,3})\s+(.*)/))) { this.ensure(30); this.y -= 3; this.text(inline(m[2]), { size: m[1].length === 1 ? 11 : 10, font: this.fonts.bold, color: C.navy, gap: 2 }); continue; }
      if ((m = line.match(/^>\s?(.*)/))) { this.text(inline(m[1]), { font: this.fonts.bold, bullet: '!', gap: 2 }); continue; }
      if ((m = line.match(/^\s*[-*]\s+(.*)/))) { this.text(inline(m[1]), { bullet: '•', gap: 1.5 }); continue; }
      if ((m = line.match(/^\s*(\d+)[.)]\s+(.*)/))) { this.text(inline(m[2]), { bullet: `${m[1]}.`, gap: 1.5 }); continue; }
      this.text(inline(line), { gap: 2 });
    }
    this.y -= 4;
  }

  image(img, caption) {
    const scale = Math.min(CW / img.width, 330 / img.height, 1.5);
    const w = img.width * scale, h = img.height * scale;
    this.ensure(h + 20);
    this.page.drawImage(img, { x: M, y: this.y - h, width: w, height: h });
    this.page.drawRectangle({ x: M, y: this.y - h, width: w, height: h, borderColor: C.line, borderWidth: 0.5 });
    this.y -= h + 4;
    this.note(caption);
    this.y -= 4;
  }

  // Header and footer on every page, once the page count is known. Appended attachment pages get a stamp instead.
  finish() {
    const all = this.doc.getPages();
    const { reg, bold } = this.fonts;
    const by = `Generated ${dt(this.meta.at)} by ${this.meta.by} from ${location.host}.`;
    all.forEach((page, i) => {
      const own = this.pages.includes(page);
      const { width: pw } = page.getSize();
      const pn = `Page ${i + 1} of ${all.length}`;
      if (!own) {
        const tag = this.clean(`Attachment to ${this.meta.attachmentOf.get(page) || ''} · ${pn}`).slice(0, 140);
        const tw = reg.widthOfTextAtSize(tag, 7.5);
        page.drawRectangle({ x: 8, y: 6, width: Math.min(tw + 10, pw - 16), height: 14, color: C.white, opacity: 0.9 });
        page.drawText(tag, { x: 13, y: 10, size: 7.5, font: reg, color: C.navy });
        return;
      }
      if (this.meta.logo) page.drawImage(this.meta.logo, { x: M, y: H - M - 32, width: 32 * this.meta.logo.width / this.meta.logo.height, height: 32 });
      const right = (s, y, size, font, color) => { const t = this.clean(s); page.drawText(t, { x: W - M - font.widthOfTextAtSize(t, size), y, size, font, color }); };
      right(this.meta.heading, H - M - 11, 11, bold, C.navy);
      right(this.meta.sub, H - M - 23, 8, reg, C.muted);
      if (this.meta.confidential) right(this.meta.confidential, H - M - 34, 8, bold, C.bad);
      page.drawRectangle({ x: M, y: H - M - 44, width: CW, height: 2, color: C.navy });
      page.drawLine({ start: { x: M, y: M + 18 }, end: { x: W - M, y: M + 18 }, thickness: 0.5, color: C.line });
      page.drawText(this.clean(by), { x: M, y: M + 8, size: 7, font: reg, color: C.muted });
      page.drawText(this.clean('Uncontrolled once printed or downloaded. The intranet holds the master record.'), { x: M, y: M - 1, size: 7, font: reg, color: C.muted });
      right(pn, M + 8, 8, bold, C.navy);
      right(this.meta.ref, M - 1, 7, reg, C.muted);
    });
  }
}

// ---- Loading pictures -------------------------------------------------------------
// Phone photos are shrunk and re-saved as JPEG so a PDF with a dozen photos stays small enough to email.
async function toJpeg(blob, max = 1400) {
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  const g = cv.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
  g.drawImage(bmp, 0, 0, cv.width, cv.height);
  const out = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.8));
  return new Uint8Array(await out.arrayBuffer());
}
async function logoPng() {
  const img = new Image();
  img.src = '/brand/logo-dark.svg';
  await img.decode();
  const cv = document.createElement('canvas');
  cv.width = 414; cv.height = Math.round(414 * (img.naturalHeight || 93.54) / (img.naturalWidth || 138.18));
  cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
  const out = await new Promise((res) => cv.toBlob(res, 'image/png'));
  return new Uint8Array(await out.arrayBuffer());
}
async function fetchFile(id) {
  const res = await fetch(`/api/files/${id}`);
  if (!res.ok) throw new Error(`file ${id} could not be downloaded (${res.status})`);
  return res.blob();
}
const size = (n) => (!n ? '' : n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

// ---- One record ----------------------------------------------------------------------
const SKIP = ['slug', 'source_id', 'item_id'];
const BLOCK = ['textarea', 'markdown', 'list'];

function showValue(f, v) {
  if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) return '';
  switch (f.type) {
    case 'user': return name(v);
    case 'machine': return machine(v);
    case 'bool': return yes(v);
    case 'date': return d(v);
    case 'datetime': return dt(v);
    case 'ppe': return v.map((k) => PPE[k]?.label || k).join(', ');
    case 'list': return v.map((x) => `• ${x}`).join('\n');
    case 'quiz': return `${v.length} question${v.length === 1 ? '' : 's'}`;
    default: return String(v);
  }
}

async function renderRecord(w, ctx, resName, rec) {
  const res = RESOURCES[resName];
  const ref = recordRef(resName, rec);
  w.kicker(label(resName));
  w.title(recordTitle(resName, rec));
  const titleKey = rec.title !== undefined ? 'title' : rec.name !== undefined ? 'name' : null;
  const ownerF = res.owner && res.fields.find((f) => f.k === res.owner);
  const status = rec.status ? [['Status', rec.status, { bold: true }]] : [];
  const extraRisk = [];
  if ('likelihood' in rec && riskRating(rec.likelihood, rec.consequence)) extraRisk.push([resName === 'risk_assessments' ? 'Risk before controls' : 'Risk rating', `${risk(rec.likelihood, rec.consequence)}: likelihood ${rec.likelihood}, consequence ${rec.consequence}`, { bold: true }]);
  if ('residual_likelihood' in rec && riskRating(rec.residual_likelihood, rec.residual_consequence)) extraRisk.push(['Risk with controls', `${risk(rec.residual_likelihood, rec.residual_consequence)}: likelihood ${rec.residual_likelihood}, consequence ${rec.residual_consequence}`, { bold: true }]);
  w.fields([
    ['Record ID', `${ref} (database id ${rec.id})`, { bold: true }],
    ...status,
    ...(ownerF?.hide ? [[ownerF.label, name(rec[res.owner])]] : []),
    ['Entered by', name(rec.created_by)],
    ['Entered', dt(rec.created_at)],
    ['Last changed', rec.updated_at && rec.updated_at !== rec.created_at ? dt(rec.updated_at) : 'Not changed since it was entered'],
    ...extraRisk,
  ]);

  w.section('Details');
  const files = [];
  const grid = [];
  const flushGrid = () => { if (grid.length) { w.fields(grid.splice(0)); } };
  for (const f of res.fields) {
    if (SKIP.includes(f.k) || f.k === titleKey || f.k === 'status' || (ownerF?.hide && f.k === res.owner)) continue;
    if (f.hide && (rec[f.k] === null || rec[f.k] === undefined)) continue;
    if (f.type === 'file' || f.type === 'files') {
      const list = Array.isArray(rec[f.k]) ? rec[f.k] : rec[f.k] ? [rec[f.k]] : [];
      list.forEach((file) => files.push({ field: f.label, file }));
      grid.push([f.label, list.length ? list.map((x) => x.name).join(', ') + ' (see Attachments)' : '']);
      continue;
    }
    const val = showValue(f, rec[f.k]);
    if (BLOCK.includes(f.type) && val) {
      flushGrid();
      w.subhead(f.label);
      if (f.type === 'markdown') w.markdown(rec[f.k]); else w.text(val, { size: 9.5 });
      continue;
    }
    grid.push([f.label, val]);
  }
  flushGrid();

  await EXTRAS[resName]?.(w, ctx, rec);
  if (PDF_TYPES[resName].actions) linkedActions(w, ctx, PDF_TYPES[resName].actions, rec);
  await attachments(w, ctx, ref, files);
  history(w, ctx, resName, rec);
}

function linkedActions(w, ctx, sourceType, rec) {
  const acts = (ctx.actions || []).filter((a) => a.source_type === sourceType && a.source_id === rec.id);
  w.section('Corrective actions');
  w.table([['ID', 0.7], ['Action', 2.6], ['Control type', 1], ['Owner', 1.1], ['Due', 0.9], ['Status', 0.8], ['What was done', 2]],
    acts.map((a) => [recordRef('actions', a), a.title, a.control_type, name(a.assigned_to), d(a.due_date), a.status + (a.completed_at ? `, ${d(a.completed_at)}` : ''), a.completion_notes]));
}

function history(w, ctx, entity, rec) {
  if (!ctx.history) return;
  const rows = ctx.history.filter((h) => h.entity === entity && h.entity_id === rec.id);
  w.section('Change history');
  w.note('From the intranet activity log. Each save is recorded with who made it and when.');
  w.table([['When', 1.4], ['Who', 1.5], ['What', 0.9], ['Detail', 2.6]],
    rows.map((h) => [dt(h.at), h.user_name ? `${h.user_name} (${h.user_email})` : name(h.user_id), { create: 'Created', update: 'Changed', 'pdf-export': 'PDF exported', signoff: 'Signed off', revoke: 'Revoked', 'quiz-passed': 'Quiz passed', acknowledge: 'Acknowledged' }[h.action] || h.action, h.detail]));
}

async function attachments(w, ctx, ref, files) {
  if (!files.length) return;
  w.section('Attachments');
  const notes = [];
  for (const [i, { field, file }] of files.entries()) {
    const type = file.type || '';
    let what;
    if (/^image\//.test(type)) what = 'Picture, shown below';
    else if (type === 'application/pdf') {
      if (!ctx.append) what = 'PDF, not included in this export. Download it from the intranet.';
      else {
        try {
          const src = await PDFDocument.load(await (await fetchFile(file.id)).arrayBuffer());
          ctx.queue.push({ src, label: `${ref} ${file.name}` });
          what = `PDF (${src.getPageCount()} page${src.getPageCount() === 1 ? '' : 's'}), appended at the end of this document`;
        } catch (e) {
          what = /encrypt/i.test(e.message) ? 'PDF is password protected so it could not be appended. Supply it separately.' : `Could not be appended (${e.message}). Supply it separately.`;
        }
      }
    } else what = 'Not included. Download it from the intranet.';
    notes.push([String(i + 1), field, file.name, size(file.size), `file ${file.id}`, what]);
  }
  w.table([['No.', 0.4], ['Field', 1.2], ['File name', 2], ['Size', 0.6], ['Intranet ref.', 0.7], ['In this PDF', 2.2]], notes);
  for (const [i, { file }] of files.entries()) {
    if (!/^image\//.test(file.type || '')) continue;
    try {
      const img = await ctx.doc.embedJpg(await toJpeg(await fetchFile(file.id)));
      w.image(img, `Attachment ${i + 1}: ${file.name}`);
    } catch (e) {
      w.note(`Attachment ${i + 1} (${file.name}) could not be shown: ${e.message}. Download it from the intranet.`);
    }
  }
}

// ---- Extra sections for particular record types ------------------------------------
const EXTRAS = {
  toolbox_talks(w, ctx, rec) {
    const list = (ctx.attendance || []).filter((a) => a.talk_id === rec.id);
    w.section('Attendance');
    w.note('"Confirmed" means the person confirmed their own attendance in the intranet. "Marked present" means a manager recorded them and they have not confirmed yet.');
    w.table([['Name', 2], ['Attendance', 2.5]], list.map((a) => [name(a.user_id), a.signed_at ? `Confirmed by the attendee ${dt(a.signed_at)}` : `Marked present by ${name(a.marked_by) || 'a manager'}, not yet confirmed`]));
  },
  testtag_items(w, ctx, rec) {
    w.section('Test history');
    w.table([['Date tested', 1], ['Result', 0.6], ['Tested by', 2], ['Notes', 2.5], ['Entered', 1.4]],
      (ctx.tests || []).filter((t) => t.item_id === rec.id).map((t) => [d(t.tested_on), t.result, t.tested_by, t.notes, `${dt(t.created_at)} ${name(t.created_by)}`]));
  },
  policies(w, ctx, rec) {
    if (!ctx.acks || !rec.requires_ack) return;
    const v = rec.version || 1;
    const acks = ctx.acks.filter((a) => a.policy_id === rec.id);
    w.section(`Acknowledgements of version ${v}`);
    const people = state.users.filter((u) => u.active || acks.some((a) => a.user_id === u.id && a.version === v));
    w.table([['Name', 2], ['Acknowledged', 2]], people.map((u) => { const a = acks.find((x) => x.user_id === u.id && x.version === v); return [u.name + (u.active ? '' : ' (left)'), a ? dt(a.acked_at) : 'NOT YET ACKNOWLEDGED']; }));
    const older = acks.filter((a) => a.version !== v);
    if (older.length) { w.subhead('Earlier versions'); w.table([['Name', 2], ['Version', 0.6], ['Acknowledged', 2]], older.map((a) => [name(a.user_id), a.version, dt(a.acked_at)])); }
  },
};

// ---- Training and pre-start records (not generic registers) ---------------------------
function renderTraining(w, ctx, r) {
  const mod = ctx.modules.find((m) => m.id === r.module_id) || {};
  w.kicker('Training and competency record');
  w.title(`${name(r.user_id)}: ${mod.title || 'Removed module'}`);
  w.fields([
    ['Record ID', `${recordRef('training_records', r)} (database id ${r.id})`, { bold: true }],
    ['Current status', r.state, { bold: true }],
    ['Person', name(r.user_id)],
    ['Training module', `${mod.title || ''} (version ${r.module_version || 1}${mod.version && mod.version !== r.module_version ? `; current version is ${mod.version}` : ''})`],
    ['Machine', machine(mod.machine_id) || 'General training'],
  ]);
  w.section('Step 1 and 2: training and quiz');
  w.fields([['Quiz score', r.quiz_score !== null && r.quiz_score !== undefined ? `${r.quiz_score}% (pass mark ${mod.pass_mark ?? 100}%)` : ''], ['Quiz passed', dt(r.quiz_passed_at)], ['Declaration made', dt(r.declared_at)]]);
  w.subhead('Declaration the person agreed to');
  w.text(`"${DECLARATION}"`, { size: 9 });
  w.section('Step 3: supervisor practical assessment');
  if (!r.signed_off_at) w.text('Not yet assessed. The person must not operate this equipment unsupervised until they are signed off.', { size: 9.5, font: w.fonts.bold });
  else {
    w.fields([['Outcome', r.status === 'Not yet competent' ? 'Not yet competent' : 'Competent', { bold: true }], ['Assessed by', name(r.signed_off_by)], ['Assessed', dt(r.signed_off_at)],
      ['Refresher due', d(r.expires_at) || 'No refresher period set'], ['Assessor notes', r.signoff_notes]]);
    const items = mod.practical_items || [];
    const seen = r.observed || [];
    w.subhead('Practical checks observed');
    w.table([['Check', 4], ['Observed', 1]], [...items.map((it) => [it, seen.includes(it) ? 'Observed' : 'Not observed']), ...seen.filter((x) => !items.includes(x)).map((x) => [`${x} (no longer in the module)`, 'Observed'])]);
    if (r.status === 'Competent' || r.status === 'Revoked') w.note('At sign-off the assessor confirmed: "I personally observed this person and I am satisfied they can operate this equipment safely without direct supervision."');
  }
  if (r.revoked_at) { w.section('Revoked'); w.fields([['Revoked by', name(r.revoked_by)], ['Revoked', dt(r.revoked_at)], ['Reason', r.revoke_reason]]); }
  history(w, ctx, 'training_records', r);
}

function renderPrestart(w, ctx, p) {
  w.kicker('Pre-start check');
  w.title(`${machine(p.machine_id)}: ${p.all_ok ? 'all OK' : 'fault found'}`);
  w.fields([
    ['Record ID', `${recordRef('prestart_checks', p)} (database id ${p.id})`, { bold: true }],
    ['Machine', machine(p.machine_id)], ['Checked by', name(p.user_id)], ['Checked', dt(p.created_at)],
    ['Result', p.all_ok ? 'All items OK or not applicable' : 'One or more items FAILED', { bold: true, color: p.all_ok ? C.text : C.bad }],
    ['Hazard raised', p.hazard_id ? `${recordRef('hazards', { id: p.hazard_id })}, raised automatically` : ''],
    ['Notes', p.notes],
  ]);
  w.table([['Checklist item', 4], ['Result', 1]], (p.results || []).map((x) => [x.item, { ok: 'OK', fail: 'FAIL', na: 'N/A' }[x.result] || x.result]));
}

// ---- Building and saving ------------------------------------------------------------
async function context(resName, rows, { append }) {
  const ctx = { append, queue: [] };
  const ids = rows.map((r) => r.id);
  const jobs = [];
  if (PDF_TYPES[resName].actions) jobs.push(api(`r/actions?source_type=${encodeURIComponent(PDF_TYPES[resName].actions)}`).then((x) => { ctx.actions = x; }));
  if (resName === 'toolbox_talks') jobs.push(api('toolbox/attendance').then((x) => { ctx.attendance = x; }));
  if (resName === 'testtag_items') jobs.push(api('r/testtag_tests').then((x) => { ctx.tests = x; }));
  if (resName === 'policies' && isManager()) jobs.push(api('policies/acks').then((x) => { ctx.acks = x; }));
  if (resName === 'training_records') jobs.push(api('r/training_modules').then((x) => { ctx.modules = x; }));
  if (isManager() && resName !== 'prestart_checks') {
    // The history endpoint takes up to 90 ids at a time.
    for (let i = 0; i < ids.length; i += 90) jobs.push(api(`history/${resName}?ids=${ids.slice(i, i + 90).join(',')}`).then((x) => { (ctx.history ||= []).push(...x); }));
    if (!ids.length) ctx.history = [];
  }
  await Promise.all(jobs);
  ctx.modTitle = (id) => ctx.modules?.find((m) => m.id === id)?.title || '';
  return ctx;
}

async function build(resName, rows, { heading, sub, ref, label: logLabel, full, append, summary, filename }) {
  // Log first: if the server cannot be reached, nothing leaves the building unrecorded.
  const logged = await api('exports', { method: 'POST', body: { entity: resName, ids: rows.map((r) => r.id), label: logLabel } });
  const doc = await PDFDocument.create();
  const fonts = { reg: await doc.embedFont(StandardFonts.Helvetica), bold: await doc.embedFont(StandardFonts.HelveticaBold) };
  let logo = null;
  try { logo = await doc.embedPng(await logoPng()); } catch { /* the header still has the company name */ }
  const meta = { at: logged.at, by: `${state.me.name} (${state.me.email})`, heading, sub, ref, logo, confidential: PDF_TYPES[resName].confidential, attachmentOf: new Map() };
  doc.setTitle(logLabel);
  doc.setAuthor('Print City');
  doc.setSubject(sub);
  doc.setCreator('Print City intranet');
  doc.setProducer('Print City intranet (pdf-lib)');
  doc.setCreationDate(new Date(logged.at));
  const w = new Writer(doc, fonts, meta);
  const ctx = await context(resName, rows, { append });
  ctx.doc = doc;
  w.newPage();
  if (summary) summary(w, ctx);
  const one = resName === 'training_records' ? renderTraining : resName === 'prestart_checks' ? renderPrestart : (w2, c, r) => renderRecord(w2, c, resName, r);
  if (full) {
    for (const [i, r] of rows.entries()) {
      if (summary || i > 0) w.newPage();
      await one(w, ctx, r);
    }
  }
  for (const { src, label: l } of ctx.queue) {
    const copied = await doc.copyPages(src, src.getPageIndices());
    copied.forEach((p) => { doc.addPage(p); meta.attachmentOf.set(p, l); });
  }
  w.finish();
  const bytes = await doc.save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  a.download = filename;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast('PDF downloaded');
}

const slug = (s) => String(s).replace(/[^\w-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// One record, in full, with photos and attached PDFs.
export async function recordPdf(resName, rec) {
  const ref = recordRef(resName, rec);
  return build(resName, [rec], {
    heading: label(resName), sub: 'Print City work health and safety record', ref, label: `${ref} ${recordTitle(resName, rec)}`.slice(0, 200),
    full: true, append: true, filename: `PrintCity-${ref}-${slug(recordTitle(resName, rec))}.pdf`,
  });
}

// A register: a summary table of every record, then (optionally) each record in full.
export async function registerPdf(resName, rows, { from, to, filter, full, append }) {
  const cfg = PDF_TYPES[resName];
  const period = from || to ? `${from ? d(from) : 'the start'} to ${to ? d(to) : d(stamp())}` : 'All dates';
  const title = plural(resName);
  return build(resName, rows, {
    heading: title, sub: `Print City register extract · ${period}`, ref: `${title} · ${rows.length} record${rows.length === 1 ? '' : 's'}`,
    label: `Register: ${title}, ${period}${filter ? ', ' + filter : ''}`.slice(0, 200), full, append,
    filename: `PrintCity-${slug(title)}-${from || 'all'}-to-${to || stamp()}.pdf`,
    summary: (w, ctx) => {
      w.kicker('Register extract');
      w.title(title);
      w.fields([['Period', cfg.date ? period : 'Not filtered by date'], ['Filter', filter || 'None'], ['Records', String(rows.length)],
        ['Contents', full ? 'This summary, then each record in full on its own page' + (append ? ', then attached PDF documents' : '') : 'Summary only. Download a single record for its full detail.']]);
      w.table([['ID', 0.7], ...cfg.cols.map(([h, , wd]) => [h, wd])], rows.map((r) => [recordRef(resName, r), ...cfg.cols.map(([, fn]) => fn(r, ctx))]));
    },
  });
}

// ---- The export pop-up -----------------------------------------------------------------
// rows: what is on screen now (tab and search applied). filter: a description of that, for the PDF.
export function exportDialog(resName, rows, filter = '', { load } = {}) {
  const cfg = PDF_TYPES[resName];
  const dateRow = cfg.date ? `<div class="row"><label class="field"><span>From</span><input type="date" name="from"></label><label class="field"><span>To</span><input type="date" name="to" value="${esc(state.me.today || stamp())}"></label></div>` : '';
  const dlg = modal(`Download PDF: ${plural(resName)}`, `<form class="form">
      <p class="intro">For an auditor, inspector or SafeWork SA. ${load ? 'Choose the dates to include.' : `${rows.length} record${rows.length === 1 ? '' : 's'} on screen${filter ? ` (${esc(filter)})` : ''}.`} The export is recorded in the activity log with your name.</p>
      ${dateRow}
      <label class="check"><input type="checkbox" name="full" checked> Include each record in full, with photos</label>
      <label class="check"><input type="checkbox" name="append"> Also add attached PDF documents (service reports, safety data sheets). This can make a large file.</label>
      <div class="form-actions"><button class="primary" type="submit">Download PDF</button><button type="button" data-close>Cancel</button></div></form>`);
  $('form', dlg).addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target.elements;
    run(e.submitter, async () => {
      const from = f.from?.value || '', to = f.to?.value || '';
      if (from && to && to < from) throw new Error('The "To" date is before the "From" date.');
      if (load) rows = await load(from, to);
      const picked = rows.filter((r) => { const day = dayOf(r[cfg.date] || (cfg.date === 'occurred_at' ? r.created_at : '')); return !cfg.date || ((!from || day >= from) && (!to || (day && day <= to))); });
      if (!picked.length) throw new Error('No records fall in that date range.');
      e.submitter.textContent = `Building PDF (${picked.length} records)...`;
      await registerPdf(resName, picked, { from, to, filter, full: f.full.checked, append: f.append.checked });
      dlg.close();
    }).finally(() => { if (e.submitter) e.submitter.textContent = 'Download PDF'; });
  });
}

// "Download PDF" button handlers for one record.
const busy = (btn, fn) => run(btn, async () => {
  const old = btn.textContent;
  btn.textContent = 'Building PDF...';
  try { await fn(); } finally { btn.textContent = old; }
});
export const downloadRecord = (btn, resName, rec) => busy(btn, () => recordPdf(resName, rec));
export const downloadTraining = (btn, rec) => busy(btn, async () => {
  const ref = recordRef('training_records', rec);
  const mod = (await api('r/training_modules')).find((m) => m.id === rec.module_id);
  await build('training_records', [rec], { heading: 'Training and competency record', sub: 'Print City work health and safety record', ref,
    label: `${ref} ${name(rec.user_id)}: ${mod?.title || ''}`, full: true, filename: `PrintCity-${ref}-${slug(name(rec.user_id))}-${slug(mod?.title || 'training')}.pdf` });
});
export const downloadPrestart = (btn, rec) => busy(btn, () => {
  const ref = recordRef('prestart_checks', rec);
  return build('prestart_checks', [rec], { heading: 'Pre-start check', sub: 'Print City work health and safety record', ref,
    label: `${ref} ${machine(rec.machine_id)}`, full: true, filename: `PrintCity-${ref}-${slug(machine(rec.machine_id))}.pdf` });
});
