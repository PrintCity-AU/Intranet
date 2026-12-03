// Checks reading test and tag reports (CSV and Excel) without a server. Run with: node test/tagimport.mjs
import { readFile } from 'node:fs/promises';
import { parseCsv, parseXlsx, parseDate, parseResult, parseInterval, guessKind, findHeaderRow, guessMapping, buildItems, compare } from '../public/js/tagimport.js';

let failures = 0;
const eq = (got, want, name) => {
  const pass = JSON.stringify(got) === JSON.stringify(want);
  if (!pass) failures++;
  console.log(`${pass ? '  ok ' : 'FAIL '} ${name}${pass ? '' : ` (got ${JSON.stringify(got)}, want ${JSON.stringify(want)})`}`);
};

eq(parseCsv('a,b\n"x, y","he said ""hi"""\r\n1,\n'), [['a', 'b'], ['x, y', 'he said "hi"'], ['1', '']], 'CSV quotes, commas and blank cells');
eq(parseCsv('﻿Tag;Item\nA1;Drill'), [['Tag', 'Item'], ['A1', 'Drill']], 'semicolon CSV with Excel BOM');
eq(parseCsv('Tag\tItem\nA1\t"Two\nlines"'), [['Tag', 'Item'], ['A1', 'Two\nlines']], 'tab separated with a newline in quotes');

eq(parseDate('03/04/2026'), '2026-04-03', 'dates are day first');
eq(parseDate('3.4.26'), '2026-04-03', 'two-digit year');
eq(parseDate('2026-04-03 00:00:00'), '2026-04-03', 'ISO with time');
eq(parseDate('3-Apr-2026'), '2026-04-03', 'day-month name-year');
eq(parseDate('April 3, 2026'), '2026-04-03', 'month name first');
eq(parseDate('46115'), '2026-04-03', 'Excel serial number');
eq(parseDate('31/02/2026'), null, 'impossible date rejected');
eq(parseDate('N/A'), '', 'N/A is blank');
eq([parseResult('PASS'), parseResult('p'), parseResult('Tagged'), parseResult('Failed'), parseResult('Danger tagged'), parseResult(''), parseResult('maybe')], ['Pass', 'Pass', 'Pass', 'Fail', 'Fail', '', null], 'results');
eq([parseInterval('6 months'), parseInterval('12M'), parseInterval('5 yrs'), parseInterval('annual'), parseInterval('3'), parseInterval('soon')], [6, 12, 60, 12, 3, null], 'intervals');
eq([guessKind('Ext lead 10m'), guessKind('Portable RCD'), guessKind('CO2 extinguisher'), guessKind('Kettle')], ['Extension lead / power board', 'RCD (safety switch)', 'Fire extinguisher', ''], 'kind from description');

const sheets = await parseXlsx(await readFile(new URL('./fixtures/tag-report.xlsx', import.meta.url)));
eq(sheets.map((s) => s.name), ['Summary', 'Test Results'], 'xlsx sheet names');
const rows = sheets[1].rows;
const h = findHeaderRow(rows);
eq(h, 2, 'header row found below a title row');
eq(rows[3].slice(0, 6), ['A0001', 'Kettle', 'Lunch room', 'Breville', '2026-06-03', 'PASS'], 'xlsx date cells read as dates');
const map = guessMapping(rows[h]);
eq(map, ['asset_no', 'name', 'location', 'notes', 'tested_on', 'result', 'next_due', 'tested_by', 'interval'], 'columns matched from headings');

let { items, errors } = buildItems(rows, h, map, { today: '2026-12-03' });
eq(items.length, 3, 'repeated tag becomes one item');
const kettle = items.find((i) => i.asset_no === 'A0001');
eq(kettle.tests.map((t) => t.tested_on), ['2025-12-01', '2026-06-03'], 'both tests kept, oldest first');
eq([kettle.next_due, kettle.interval_months, kettle.environment, kettle.tests[1].notes], ['2026-12-03', 6, 'Workshop / production floor (6 months)', 'Make: Breville'], 'latest test sets next due and frequency');
const lead = items.find((i) => i.asset_no === 'A0002');
eq([lead.kind, lead.tests[0].result, lead.next_due], ['Extension lead / power board', 'Fail', '2026-12-03'], 'lead kind guessed, fail kept, next due from frequency');
eq(errors.filter((e) => e.needsTester).length, 1, 'missing tester is flagged');
({ items, errors } = buildItems(rows, h, map, { today: '2026-12-03', defaultTester: 'Acme Test & Tag' }));
eq([items[2].tests[0].tested_by, items[2].interval_months, items[2].environment, errors.length], ['Acme Test & Tag', 12, 'Hostile environment, cords flexed or abused (12 months)', 0], 'default tester and 12 month frequency');

const csv = parseCsv('Asset,Item,Date,Result\nX1,Drill,1/1/2026,Pass\nX1,Drill,1/1/2026,Pass\n,,,\nX2,Saw,tomorrow,Pass\nX3,Grinder,1/1/2099,Pass\n,Fan,,\n');
({ items, errors } = buildItems(csv, 0, guessMapping(csv[0]), { today: '2026-12-03', defaultTester: 'T' }));
eq(items.map((i) => i.name), ['Drill', 'Fan'], 'bad rows skipped, blank rows ignored');
eq(errors.map((e) => e.line), [3, 5, 6], 'errors point at spreadsheet row numbers');

const cmp = compare(buildItems(rows, h, map, { today: '2026-12-03', defaultTester: 'T' }).items,
  [{ id: 7, asset_no: 'a0001 ', name: 'Kettle' }, { id: 8, asset_no: 'A0003', name: 'RCD' }], [{ item_id: 7, tested_on: '2025-12-01' }, { item_id: 8, tested_on: '2026-06-03' }]);
eq(cmp.map((c) => [c.asset_no, c.status, c.newTests.length]), [['A0001', 'update', 1], ['A0002', 'new', 1], ['A0003', 'same', 0]], 'preview matches tags ignoring case and spaces');

if (failures) { console.log(`\n${failures} failed`); process.exit(1); }
console.log('\nAll import checks passed');
