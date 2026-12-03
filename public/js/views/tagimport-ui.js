// "Import report" on the test and tag page: read a contractor's CSV or Excel report, match its columns,
// preview what will change, then send it to /api/testtag/import in parts. Loaded only when someone clicks it.
import { TESTTAG_ENV } from '../schema.js';
import { readTable, findHeaderRow, guessMapping, buildItems, compare, TARGETS } from '../tagimport.js';
import { $, $$, api, esc, state, modal, toast, run, badge, fmtDate } from '../ui.js';

const STATUS = { new: ['New item', 'ok'], update: ['Adds to existing item', 'warn'], same: ['Already recorded', 'mid'] };

export function openImport(onDone) {
  const d = modal('Import a test and tag report', `
    <p>Load the report from your test and tag contractor as a <strong>CSV or Excel (.xlsx)</strong> file. You will see what it found before anything is saved.</p>
    <ul class="small">
      <li>Items are matched on <strong>tag / asset number</strong>. An item already in the register gets the new tests added to its history; it is not added twice.</li>
      <li>Items with no tag number are matched on description and location.</li>
      <li>If the report lists the same tag more than once with different dates, each date becomes a test in that item's history.</li>
      <li>Every import is recorded in the activity log.</li>
    </ul>
    <label class="field"><span>Report file</span><input type="file" data-file accept=".csv,.tsv,.txt,.xlsx,.xlsm,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label>
    <div data-step2></div>`, { wide: true });
  let sheets = [], sheet = 0, headerRow = 0, mapping = [], fileName = '', existing = null, preview = [];
  const step2 = $('[data-step2]', d);
  const opts = { defaultTester: '', defaultEnv: Object.keys(TESTTAG_ENV)[0], today: state.me.today };

  const draw = () => {
    const rows = sheets[sheet].rows;
    const headers = rows[headerRow] || [];
    const samples = (i) => rows.slice(headerRow + 1).map((r) => r?.[i]).filter((v) => v !== undefined && String(v).trim()).slice(0, 3);
    const cols = headers.map((h, i) => ({ h, i })).filter(({ h, i }) => String(h).trim() || samples(i).length);
    step2.innerHTML = `
      <div class="row">
        ${sheets.length > 1 ? `<label class="field"><span>Sheet</span><select data-sheet>${sheets.map((s, i) => `<option value="${i}" ${i === sheet ? 'selected' : ''}>${esc(s.name)} (${s.rows.length} rows)</option>`).join('')}</select></label>` : ''}
        <label class="field"><span>Headings are on row</span><input type="number" min="1" max="${rows.length}" value="${headerRow + 1}" data-header></label>
      </div>
      <h3>Match the columns</h3>
      <p class="hint">We guessed from the headings. Change any that are wrong, and set columns you do not need to "Ignore".</p>
      <div class="scroll"><table class="plain"><thead><tr><th>Column in your file</th><th>Example values</th><th>Goes into</th></tr></thead><tbody>
      ${cols.map(({ h, i }) => `<tr><td><strong>${esc(h || `Column ${i + 1}`)}</strong></td><td class="small muted">${samples(i).map(esc).join('<br>')}</td>
        <td><select data-map="${i}"><option value="">Ignore</option>${TARGETS.map((t) => `<option value="${t.k}" ${mapping[i] === t.k ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}</select></td></tr>`).join('')}
      </tbody></table></div>
      <div class="row">
        <label class="field"><span>Tested by, for rows that do not name a tester</span><input type="text" data-tester value="${esc(opts.defaultTester)}" placeholder="Name and company"></label>
        <label class="field"><span>Test frequency, for items where the report does not give one</span><select data-env>${Object.keys(TESTTAG_ENV).filter((k) => TESTTAG_ENV[k]).map((k) => `<option ${k === opts.defaultEnv ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
      </div>
      <div data-preview></div>`;
    drawPreview();
  };

  const drawPreview = () => {
    const box = $('[data-preview]', d);
    const rows = sheets[sheet].rows;
    const issues = [];
    if (!mapping.includes('asset_no') && !mapping.includes('name')) issues.push('Choose which column has the tag number or the item description.');
    if (!mapping.includes('tested_on')) issues.push('No column is set as "Date tested", so items will be added with no test history.');
    if (mapping.includes('tested_on') && !mapping.includes('result')) issues.push('No column is set as "Result", so every test will be recorded as a pass.');
    if (!mapping.includes('asset_no') && !mapping.includes('name')) { box.innerHTML = `<p class="text-bad">${esc(issues[0])}</p>`; preview = []; return; }
    const { items, errors } = buildItems(rows, headerRow, mapping, opts);
    preview = compare(items, existing.items, existing.tests);
    const count = (s) => preview.filter((p) => p.status === s).length;
    const newTests = preview.reduce((n, p) => n + p.newTests.length, 0);
    const blocking = errors.filter((e) => e.needsTester);
    const skipped = errors.filter((e) => !e.dup && !e.needsTester);
    const toSend = preview.filter((p) => p.status !== 'same');
    box.innerHTML = `
      <h3>Preview</h3>
      ${issues.map((m) => `<p class="text-bad small">${esc(m)}</p>`).join('')}
      <p>${badge(`${count('new')} new items`, 'ok')} ${badge(`${count('update')} existing items get new tests`, 'warn')} ${badge(`${count('same')} already up to date`, 'mid')} ${badge(`${newTests} tests to add`, '')}
        ${skipped.length ? badge(`${skipped.length} rows skipped`, 'bad') : ''}</p>
      ${errors.length ? `<details ${blocking.length || skipped.length ? 'open' : ''}><summary>${errors.length} row${errors.length === 1 ? '' : 's'} need a look</summary><ul class="small">${errors.slice(0, 200).map((e) => `<li>Row ${e.line}: ${esc(e.msg)}</li>`).join('')}</ul></details>` : ''}
      <div class="scroll" style="max-height:50vh"><table class="plain"><thead><tr><th>Status</th><th>Tag</th><th>Item</th><th>Location</th><th>Tests to add</th><th>Latest result</th><th>Next due</th></tr></thead><tbody>
      ${preview.slice(0, 500).map((p) => {
        const last = p.tests[p.tests.length - 1];
        return `<tr><td>${badge(...STATUS[p.status])}</td><td>${esc(p.asset_no || '')}</td><td>${esc(p.name)}<div class="muted small">${esc(p.kind)}</div></td><td>${esc(p.location || '')}</td>
          <td class="small">${p.newTests.map((t) => fmtDate(t.tested_on)).join('<br>') || '<span class="muted">none</span>'}</td>
          <td>${last ? badge(last.result, last.result === 'Pass' ? 'ok' : 'bad') : ''}</td><td>${esc(fmtDate(p.next_due || ''))}</td></tr>`;
      }).join('')}</tbody></table></div>
      ${preview.length > 500 ? `<p class="muted small">Showing the first 500 of ${preview.length} items. All of them will be imported.</p>` : ''}
      <div class="form-actions"><button class="primary" data-go ${!toSend.length || blocking.length ? 'disabled' : ''}>Import ${toSend.length} item${toSend.length === 1 ? '' : 's'}</button><button data-close>Cancel</button></div>
      ${blocking.length ? '<p class="text-bad small">Some tests have no tester name. Fill in "Tested by" above to continue.</p>' : ''}
      <p class="muted small" data-progress></p>`;
  };

  const go = async (btn) => {
    const toSend = preview.filter((p) => p.status !== 'same');
    // Parts of up to 100 items and about 300 tests, to stay inside Cloudflare's per-request limits.
    const parts = [];
    let cur = [], tests = 0;
    for (const p of toSend) {
      if (cur.length && (cur.length >= 100 || tests + p.tests.length > 300)) { parts.push(cur); cur = []; tests = 0; }
      cur.push(p); tests += p.tests.length;
    }
    if (cur.length) parts.push(cur);
    const total = { created: 0, updated: 0, tests_added: 0, tests_skipped: 0 };
    const progress = $('[data-progress]', d);
    $$('select, input, button', d).forEach((x) => { x.disabled = true; });
    try {
      for (const [i, part] of parts.entries()) {
        progress.textContent = `Saving part ${i + 1} of ${parts.length}...`;
        const items = part.map(({ asset_no, name, kind, location, environment, interval_months, next_due, notes, tests: t }) =>
          ({ asset_no, name, kind, location, environment, interval_months, next_due, notes, tests: t.map(({ line, ...rest }) => rest) }));
        const r = await api('testtag/import', { method: 'POST', body: { file: fileName, part: parts.length > 1 ? `${i + 1} of ${parts.length}` : '', items } });
        for (const k of Object.keys(total)) total[k] += r[k] || 0;
      }
    } catch (e) {
      progress.textContent = '';
      $$('select, input, button', d).forEach((x) => { x.disabled = false; });
      throw new Error(`${e.message} ${total.created || total.tests_added ? `Parts already saved: ${total.created} new items and ${total.tests_added} tests. Importing the same file again will skip those.` : 'Nothing was saved.'}`);
    }
    d.close();
    toast(`Imported: ${total.created} new items, ${total.updated} existing items updated, ${total.tests_added} tests added${total.tests_skipped ? `, ${total.tests_skipped} already recorded` : ''}.`);
    onDone?.();
  };

  d.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-file]') && t.files[0]) {
      const f = t.files[0];
      run(null, async () => {
        step2.innerHTML = '<p class="muted">Reading the file...</p>';
        try {
          sheets = (await readTable(f)).filter((s) => s.rows.some((r) => r.some((c) => String(c).trim())));
          if (!sheets.length) throw new Error('That file has no rows in it.');
          if (!existing) { const [items, tests] = await Promise.all([api('r/testtag_items'), api('r/testtag_tests')]); existing = { items, tests }; }
        } catch (err) { step2.innerHTML = ''; throw err; }
        fileName = f.name;
        sheet = sheets.reduce((b, s, i) => (s.rows.length > sheets[b].rows.length ? i : b), 0);
        headerRow = findHeaderRow(sheets[sheet].rows);
        mapping = guessMapping(sheets[sheet].rows[headerRow] || []);
        draw();
      });
    }
    if (t.matches('[data-sheet]')) { sheet = Number(t.value); headerRow = findHeaderRow(sheets[sheet].rows); mapping = guessMapping(sheets[sheet].rows[headerRow] || []); draw(); }
    if (t.matches('[data-header]')) { headerRow = Math.max(0, Math.min(sheets[sheet].rows.length - 1, Number(t.value) - 1 || 0)); mapping = guessMapping(sheets[sheet].rows[headerRow] || []); draw(); }
    if (t.matches('[data-map]')) {
      const i = Number(t.dataset.map);
      // A column can only go into one field (except notes), so take it off any other column first.
      if (t.value && t.value !== 'notes') mapping = mapping.map((k) => (k === t.value ? '' : k));
      mapping[i] = t.value;
      draw();
    }
    if (t.matches('[data-env]')) { opts.defaultEnv = t.value; drawPreview(); }
  });
  d.addEventListener('input', (e) => { if (e.target.matches('[data-tester]')) { opts.defaultTester = e.target.value.trim(); drawPreview(); } });
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) run(b, () => go(b)); });
  return d;
}
