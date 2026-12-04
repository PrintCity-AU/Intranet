// End-to-end check of the API rules that matter most (permissions and the training sign-off chain).
// Run "npm run dev" in one terminal with a fresh local database, then "npm test" in another.
const BASE = process.env.BASE || 'http://localhost:8788';
let failures = 0;
const ok = (cond, name) => { if (cond) console.log('  ok  ' + name); else { failures++; console.log('FAIL  ' + name); } };

async function call(who, method, path, body) {
  const res = await fetch(`${BASE}/api/${path}`, { method, headers: { 'X-Dev-User': who, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  let data = null;
  try { data = await res.json(); } catch {}
  return { status: res.status, data };
}
const run = Date.now().toString(36);
const ADMIN = 'admin@example.com', MGR = `mgr-${run}@example.com`, STAFF = `staff-${run}@example.com`;

const me = await call(ADMIN, 'GET', 'me');
ok(me.data.role === 'admin', 'admin from ADMIN_EMAILS');
ok((await call(ADMIN, 'POST', 'users', { email: MGR, name: 'Mia Manager', role: 'manager' })).status === 201, 'admin adds a manager');
const staff = await call(STAFF, 'GET', 'me');
const mgr = await call(MGR, 'GET', 'me');
ok(staff.data.role === 'staff', 'new sign-in defaults to staff');
ok((await call(STAFF, 'POST', 'users', { email: 'x@example.com' })).status === 403, 'staff cannot add users');
ok((await call(MGR, 'PUT', `users/${staff.data.id}`, { role: 'admin' })).status === 403, 'manager cannot change roles');

// Machines
ok((await call(STAFF, 'POST', 'r/machines', { name: 'Nope' })).status === 403, 'staff cannot add machines');
const machine = (await call(MGR, 'POST', 'r/machines', { name: `Guillotine ${run}`, ppe: ['glasses', 'boots'], hazards: ['Blade'], prestart_items: ['Guards in place', 'E-stop works'], sop: '1. Step one' })).data;
ok(machine.id && machine.ppe.length === 2 && machine.status === 'Operational', 'manager adds a machine with defaults');

// Training
const quiz = [{ q: 'Where do hands go?', options: ['On the buttons', 'Under the blade'], answer: 0 }, { q: 'Guard missing?', options: ['Carry on', 'Stop and report'], answer: 1 }];
ok((await call(MGR, 'POST', 'r/training_modules', { title: 'Bad', quiz: [{ q: 'x', options: ['a'], answer: 0 }] })).status === 400, 'invalid quiz rejected');
const mod = (await call(MGR, 'POST', 'r/training_modules', { title: `Guillotine induction ${run}`, machine_id: machine.id, quiz, practical_items: ['Did a pre-start', 'Shut down correctly'], refresher_months: 12 })).data;
const seen = (await call(STAFF, 'GET', `r/training_modules/${mod.id}`)).data;
ok(seen.quiz.length === 2 && seen.quiz[0].answer === undefined, 'staff cannot see quiz answers');
const fail = await call(STAFF, 'POST', `training/modules/${mod.id}/attempt`, { answers: [1, 1], declared: true });
ok(fail.data.passed === false && fail.data.score === 50 && fail.data.wrong[0] === 0, 'wrong answers fail the quiz');
ok((await call(STAFF, 'POST', `training/modules/${mod.id}/attempt`, { answers: [0, 1] })).status === 400, 'declaration is required');
const pass = await call(STAFF, 'POST', `training/modules/${mod.id}/attempt`, { answers: [0, 1], declared: true });
ok(pass.data.passed && pass.data.record_id, 'correct answers pass');
let recs = (await call(STAFF, 'GET', 'training/records')).data;
ok(recs.length === 1 && recs[0].state === 'Awaiting sign-off', 'quiz pass alone is NOT competent');
const rid = pass.data.record_id;
ok((await call(STAFF, 'POST', `training/records/${rid}/signoff`, { outcome: 'Competent', confirm: true })).status === 403, 'staff cannot sign off');
ok((await call(MGR, 'POST', `training/records/${rid}/signoff`, { outcome: 'Competent', observed: ['Did a pre-start'], confirm: true })).status === 400, 'every practical check must be observed');
ok((await call(MGR, 'POST', `training/records/${rid}/signoff`, { outcome: 'Competent', observed: ['Did a pre-start', 'Shut down correctly'] })).status === 400, 'observer confirmation required');
ok((await call(MGR, 'POST', `training/records/${rid}/signoff`, { outcome: 'Competent', observed: ['Did a pre-start', 'Shut down correctly'], confirm: true, notes: 'Good' })).status === 200, 'manager signs off');
recs = (await call(STAFF, 'GET', 'training/records')).data;
ok(recs[0].state === 'Competent' && recs[0].signed_off_by === mgr.data.id && recs[0].expires_at, 'record is competent with assessor and refresher date');
ok((await call(MGR, 'POST', `training/records/${rid}/signoff`, { outcome: 'Competent', confirm: true })).status === 409, 'cannot sign off twice');
const own = await call(MGR, 'POST', `training/modules/${mod.id}/attempt`, { answers: [0, 1], declared: true });
ok((await call(MGR, 'POST', `training/records/${own.data.record_id}/signoff`, { outcome: 'Competent', observed: ['Did a pre-start', 'Shut down correctly'], confirm: true })).status === 403, 'manager cannot sign off their own training');
await call(MGR, 'PUT', `r/training_modules/${mod.id}`, { version: 2 });
recs = (await call(STAFF, 'GET', 'training/records')).data;
ok(recs[0].state === 'Retraining required', 'raising the module version forces retraining');
ok((await call(MGR, 'DELETE', `r/training_modules/${mod.id}`)).status === 403 && (await call(ADMIN, 'DELETE', `r/training_modules/${mod.id}`)).status === 409, 'modules with records cannot be deleted');

// Hazards and actions
const hz = (await call(STAFF, 'POST', 'r/hazards', { type: 'Near miss', title: 'Pallet nearly fell', description: 'x', status: 'Closed', likelihood: '3 - Possible', consequence: '4 - Major (serious injury)' })).data;
ok(hz.status === 'Open' && hz.reported_by === staff.data.id, 'staff report is open and owned by reporter');
ok((await call(STAFF, 'PUT', `r/hazards/${hz.id}`, { status: 'Closed' })).status === 403, 'staff cannot close hazards');
const act = (await call(MGR, 'POST', 'r/actions', { title: 'Fix racking', assigned_to: staff.data.id, due_date: '2020-01-01', source_type: 'Hazard', source_id: hz.id })).data;
ok(act.id, 'manager raises an action');
const done = (await call(STAFF, 'PUT', `r/actions/${act.id}`, { status: 'Done', completion_notes: 'Fixed', due_date: '2099-01-01', assigned_to: mgr.data.id })).data;
ok(done.status === 'Done' && done.completed_at && done.due_date === '2020-01-01' && done.assigned_to === staff.data.id, 'assignee can complete but not reassign or move the date');
const closed = (await call(MGR, 'PUT', `r/hazards/${hz.id}`, { status: 'Closed' })).data;
ok(closed.closed_at, 'closing a hazard stamps the time');

// Pre-start
ok((await call(STAFF, 'POST', 'prestarts', { machine_id: machine.id, results: ['ok'] })).status === 400, 'pre-start needs every item answered');
ok((await call(STAFF, 'POST', 'prestarts', { machine_id: machine.id, results: ['ok', 'fail'] })).status === 400, 'failed pre-start needs notes');
const ps = (await call(STAFF, 'POST', 'prestarts', { machine_id: machine.id, results: ['ok', 'fail'], notes: 'E-stop sticks' })).data;
ok(ps.all_ok === false && ps.hazard_id, 'failed pre-start raises a hazard');

// Test and tag
const tag = (await call(MGR, 'POST', 'r/testtag_items', { name: 'Heat gun', environment: 'Workshop / production floor (6 months)' })).data;
await call(MGR, 'POST', 'r/testtag_tests', { item_id: tag.id, tested_on: '2026-08-31', result: 'Pass', tested_by: 'Sparky' });
ok((await call(MGR, 'GET', `r/testtag_items/${tag.id}`)).data.next_due === '2027-02-28', 'recording a test sets the next due date');

// Test and tag import
const T1 = `IMP-${run}-1`, T2 = `IMP-${run}-2`;
const report = { file: 'tagger.xlsx', items: [
  { asset_no: T1, name: 'Kettle', kind: 'Electrical appliance', location: 'Lunch room', environment: 'Workshop / production floor (6 months)', interval_months: 6,
    tests: [{ tested_on: '2025-12-01', result: 'Pass', tested_by: 'Acme' }, { tested_on: '2026-06-03', result: 'Pass', tested_by: 'Acme', next_due: '2026-12-03' }] },
  { asset_no: T2, name: 'Lead', kind: 'Extension lead / power board', interval_months: 3, environment: 'Hire or portable site equipment (3 months)', tests: [{ tested_on: '2026-06-03', result: 'Fail', tested_by: 'Acme', notes: 'Cut sheath' }] },
] };
ok((await call(STAFF, 'POST', 'testtag/import', report)).status === 403, 'staff cannot import');
ok((await call(MGR, 'POST', 'testtag/import', { items: [{ name: 'X', tests: [{ tested_on: '2099-01-01', result: 'Pass', tested_by: 'A' }] }] })).status === 400, 'future test dates rejected');
ok((await call(MGR, 'POST', 'testtag/import', { items: [{ name: 'X', tests: [{ tested_on: '2026-01-01', result: 'Maybe', tested_by: 'A' }] }] })).status === 400, 'bad result rejected');
const imp = (await call(MGR, 'POST', 'testtag/import', report)).data;
ok(imp.created === 2 && imp.tests_added === 3 && imp.tests_skipped === 0, 'import creates items with their test history');
const k1 = (await call(MGR, 'GET', `r/testtag_items?asset_no=${T1}`)).data[0];
const k2 = (await call(MGR, 'GET', `r/testtag_items?asset_no=${T2}`)).data[0];
ok(k1.last_tested === '2026-06-03' && k1.next_due === '2026-12-03' && k1.status === 'In service' && k1.tested_by === 'Acme', 'imported item shows the latest test and the report\'s next due date');
ok(k2.status === 'Failed - removed from service' && k2.next_due === '2026-09-03', 'failed item is out of service, next due from frequency');
ok((await call(MGR, 'GET', `r/testtag_tests?item_id=${k1.id}`)).data.length === 2, 'both kettle tests are in the history');
const again = (await call(MGR, 'POST', 'testtag/import', { file: 'tagger.xlsx', items: [{ ...report.items[0], asset_no: T1.toLowerCase() + ' ', tests: [...report.items[0].tests, { tested_on: '2026-11-30', result: 'Pass', tested_by: 'Acme 2' }] }] })).data;
ok(again.created === 0 && again.updated === 1 && again.tests_added === 1 && again.tests_skipped === 2, 're-import matches by tag number and only adds the new test');
const k1b = (await call(MGR, 'GET', `r/testtag_items/${k1.id}`)).data;
ok(k1b.last_tested === '2026-11-30' && k1b.next_due === '2027-05-30' && k1b.tested_by === 'Acme 2', 'newer imported test updates the item');
const older = (await call(MGR, 'POST', 'testtag/import', { file: 'old.csv', items: [{ asset_no: T1, name: 'Kettle', tests: [{ tested_on: '2024-06-01', result: 'Fail', tested_by: 'Old' }] }] })).data;
ok(older.tests_added === 1 && (await call(MGR, 'GET', `r/testtag_items/${k1.id}`)).data.last_tested === '2026-11-30', 'older imported test goes into history without changing the current status');
const log = (await call(ADMIN, 'GET', 'audit')).data;
ok(log.some((l) => l.action === 'import' && l.entity === 'testtag_items' && l.entity_id === k1.id) && log.some((l) => l.entity === 'testtag_import' && /tagger\.xlsx: 2 new items/.test(l.detail)), 'imports are in the activity log');

// Privacy
await call(STAFF, 'POST', 'r/incidents', { title: 'Cut finger', occurred_at: '2026-11-01T10:00', type: 'Injury', description: 'x' });
await call(STAFF, 'POST', 'r/licences', { type: 'First aid', expires: '2026-12-01', user_id: mgr.data.id });
const other = `other-${run}@example.com`;
ok((await call(other, 'GET', 'r/incidents')).data.length === 0 && (await call(other, 'GET', 'r/licences')).data.length === 0, 'staff only see their own incidents and licences');
ok((await call(MGR, 'GET', 'r/licences')).data.some((l) => l.user_id === staff.data.id), 'a staff licence is always recorded against themselves');

// Uniforms
const itemU = (await call(MGR, 'POST', 'r/uniform_items', { name: 'Polo', sizes: ['M', 'L'], price: 30 })).data;
ok((await call(STAFF, 'POST', 'uniform-orders', { lines: [{ item_id: itemU.id, qty: 2 }] })).status === 400, 'size required');
const order = (await call(STAFF, 'POST', 'uniform-orders', { lines: [{ item_id: itemU.id, qty: 2, size: 'L' }] })).data;
ok((await call(STAFF, 'POST', `uniform-orders/${order.id}/status`, { status: 'Approved' })).status === 403, 'staff cannot approve orders');
ok((await call(MGR, 'POST', `uniform-orders/${order.id}/status`, { status: 'Approved' })).status === 200, 'manager approves');
ok((await call(MGR, 'GET', 'uniform-orders')).data.find((o) => o.id === order.id).total === 60, 'order total is calculated on the server');

// Leave (only while LEAVE_CALENDAR=on; run "npm run dev -- --binding LEAVE_CALENDAR=on" to test it switched on) and policies
if (staff.data.features?.leave) {
  const lv = (await call(STAFF, 'POST', 'r/leave', { type: 'Annual leave', start_date: '2026-12-21', end_date: '2026-12-24', status: 'Approved' })).data;
  ok(lv.status === 'Pending', 'staff cannot approve their own leave');
  ok((await call(STAFF, 'POST', 'r/leave', { type: 'Annual leave', start_date: '2026-12-21', end_date: '2026-12-01' })).status === 400, 'leave dates validated');
  await call(MGR, 'PUT', `r/leave/${lv.id}`, { status: 'Approved' });
  ok((await call(STAFF, 'PUT', `r/leave/${lv.id}`, { end_date: '2027-01-30' })).status === 403, 'decided leave cannot be edited by staff');
  ok((await call(other, 'GET', 'leave-calendar')).data.find((l) => l.id === lv.id).type === null, 'calendar hides the leave type from other staff');
} else {
  ok((await call(STAFF, 'POST', 'r/leave', { type: 'Annual leave', start_date: '2026-12-21', end_date: '2026-12-24' })).status === 404, 'leave requests refused while switched off');
  ok((await call(MGR, 'GET', 'r/leave')).status === 404 && (await call(STAFF, 'GET', 'leave-calendar')).status === 404, 'leave calendar refused while switched off');
  const dash = (await call(MGR, 'GET', 'dashboard')).data;
  ok(dash.pendingLeave.length === 0 && dash.awayToday.length === 0, 'dashboard shows no leave while switched off');
}
const pol = (await call(MGR, 'POST', 'r/policies', { title: `WHS policy ${run}`, content: 'Be safe' })).data;
ok((await call(STAFF, 'GET', 'dashboard')).data.policiesToRead.some((p) => p.id === pol.id), 'unread policy shows on the dashboard');
await call(STAFF, 'POST', `policies/${pol.id}/ack`);
ok(!(await call(STAFF, 'GET', 'dashboard')).data.policiesToRead.some((p) => p.id === pol.id), 'acknowledging clears it');
const draft = (await call(MGR, 'POST', 'r/policies', { title: `Draft policy ${run}`, content: 'Not yet', active: 0 })).data;
ok(!(await call(STAFF, 'GET', 'r/policies')).data.some((p) => p.id === draft.id), 'staff do not see draft policies');
ok((await call(STAFF, 'GET', `r/policies/${draft.id}`)).status === 404, 'staff cannot open a draft policy');
ok((await call(MGR, 'GET', 'r/policies')).data.some((p) => p.id === draft.id), 'managers see draft policies');

// Files and request safety
const fd = new FormData();
fd.append('file', new Blob(['<script>alert(1)</script>'], { type: 'text/html' }), 'evil.html');
const up = await (await fetch(`${BASE}/api/files`, { method: 'POST', headers: { 'X-Dev-User': STAFF }, body: fd })).json();
const dl = await fetch(`${BASE}/api/files/${up.id}`, { headers: { 'X-Dev-User': STAFF } });
ok(dl.headers.get('Content-Disposition').startsWith('attachment') && dl.headers.get('Content-Type') === 'application/octet-stream', 'uploaded web pages download instead of running');
const xs = await fetch(`${BASE}/api/r/notices`, { method: 'POST', headers: { 'X-Dev-User': MGR, Origin: 'https://evil.example', 'Content-Type': 'application/json' }, body: '{"title":"x"}' });
ok(xs.status === 403, 'cross-site posts are blocked');
ok((await call(STAFF, 'GET', 'audit')).status === 403 && (await call(ADMIN, 'GET', 'audit')).data.length > 0, 'activity log is admin only');

// PDF exports: each one is logged, and record history is for managers only
const ex = await call(STAFF, 'POST', 'exports', { entity: 'hazards', ids: [hz.id], label: 'HAZ test export' });
ok(ex.status === 201 && ex.data.at, 'anyone can log a PDF export');
const hist = await call(MGR, 'GET', `history/hazards?ids=${hz.id}`);
ok(hist.status === 200 && hist.data.some((h) => h.action === 'create') && hist.data.some((h) => h.action === 'pdf-export' && h.user_email === STAFF), 'record history shows who created and who exported it');
ok((await call(STAFF, 'GET', `history/hazards/${hz.id}`)).status === 403, 'staff cannot read record history');
ok((await call(STAFF, 'POST', 'exports', { ids: [1] })).status === 400, 'an export must name what was exported');
ok((await call(MGR, 'GET', 'prestarts?from=2000-01-01&to=2000-01-31')).data.length === 0 && (await call(MGR, 'GET', 'prestarts?from=nope')).status === 400, 'pre-start checks filter by date for exports');

// Chemical register and UN number lookup data
const chem = await call(MGR, 'POST', 'r/chemicals', { name: `Press wash ${run}`, un_number: '1263', shipping_name: 'Paint related material (flammable)', dg_class: '3', packing_group: 'III', erg_guide: '128', hazardous: 1 });
ok(chem.status === 201 && chem.data.un_number === '1263' && chem.data.erg_guide === '128' && chem.data.packing_group === 'III', 'chemical saves UN number, class, packing group and guide');
ok((await call(STAFF, 'POST', 'r/chemicals', { name: 'Nope' })).status === 403, 'staff cannot add chemicals');
{
  const fake = { id: 'f-' + run, name: 'sds.pdf' };
  const noFile = (await call(MGR, 'POST', 'r/chemicals', { name: `No SDS ${run}` })).data;
  const noDate = (await call(MGR, 'POST', 'r/chemicals', { name: `SDS no date ${run}`, sds: fake })).data;
  const current = (await call(MGR, 'POST', 'r/chemicals', { name: `SDS current ${run}`, sds: fake, sds_date: '2025-06-01' })).data;
  const old = (await call(MGR, 'POST', 'r/chemicals', { name: `SDS old ${run}`, sds: fake, sds_date: '2019-01-01' })).data;
  const sds = (await call(MGR, 'GET', 'dashboard')).data.sdsOld;
  const find = (c) => sds.find((x) => x.id === c.id);
  ok(find(noFile) && !find(noFile).has_sds, 'dashboard flags a chemical with no SDS file as missing');
  ok(find(noDate) && find(noDate).has_sds, 'an uploaded SDS with no issue date is flagged for its date, not as missing');
  ok(!find(current), 'an uploaded, dated, current SDS is not flagged');
  ok(find(old) && find(old).has_sds, 'an SDS over 5 years old is flagged');
}
const un = await (await fetch(`${BASE}/data/un-numbers.json`)).json();
ok(un.un['1263'].names.some((n) => n.g === '128') && un.guides['128'].title.includes('Flammable Liquids'), 'UN 1263 (paint) points to guide 128, flammable liquids');
ok(un.un['1017'].tih && un.un['1017'].names[0].n === 'Chlorine', 'UN 1017 chlorine is flagged toxic by inhalation');
ok(Object.values(un.un).every((e) => e.names.every((n) => un.guides[n.g])), 'every UN number points to a guide that exists');
ok(!/\b911\b|Poison Control Center|inside back cover/.test(JSON.stringify(un.guides)), 'guides use Australian emergency numbers');

// SafeWork SA gaps
const contacts = (await call(STAFF, 'GET', 'r/contacts')).data;
ok(contacts.some((c) => c.phone === '1300 365 255') && contacts.some((c) => c.phone === '1800 558 811') && contacts.find((c) => c.phone === '1800 777 209').name.includes('life-threatening'), 'SafeWork SA and Technical Regulator numbers are seeded');
ok((await call(STAFF, 'GET', 'r/pages?slug=emergency')).data[0].content.includes('## Testing the plan'), 'emergency plan template covers testing');
const inc = (await call(STAFF, 'POST', 'r/incidents', { title: `Crush ${run}`, occurred_at: '2026-12-01T10:00', type: 'Injury', description: 'x' })).data;
await call(MGR, 'PUT', `r/incidents/${inc.id}`, { notifiable: true });
ok((await call(ADMIN, 'DELETE', `r/incidents/${inc.id}`)).status === 409, 'notifiable incidents cannot be deleted');
ok((await call(MGR, 'PUT', `r/incidents/${inc.id}`, { notifiable: false })).status === 409, 'a manager cannot un-flag a notifiable incident');
const cc = (await call(STAFF, 'POST', 'r/concerns', { kind: 'Bullying', description: 'x', status: 'Closed' })).data;
ok(cc.status === 'Open' && cc.reported_by === staff.data.id, 'staff can raise a confidential concern');
ok((await call(other, 'GET', 'r/concerns')).data.length === 0 && (await call(other, 'GET', `r/concerns/${cc.id}`)).status === 403, 'other staff cannot see a concern');
ok((await call(MGR, 'GET', 'r/concerns')).data.some((r) => r.id === cc.id), 'managers see concerns');
ok((await call(STAFF, 'POST', 'r/hearing_tests', { user_id: staff.data.id, kind: 'Exit', tested_on: '2026-01-10' })).status === 403, 'staff cannot add hearing tests');
const ht = (await call(MGR, 'POST', 'r/hearing_tests', { user_id: staff.data.id, kind: 'Baseline (within 3 months of starting)', tested_on: '2026-01-10' })).data;
ok(ht.next_due === '2028-01-10', 'next hearing test defaults to 2 years');
ok((await call(other, 'GET', `r/hearing_tests/${ht.id}`)).status === 403, 'hearing tests are private');
await call(MGR, 'POST', 'r/machine_service', { machine_id: machine.id, done_on: '2025-01-01', kind: 'Scheduled service', done_by: 'Tech', next_due: '2025-06-01' });
const dash = (await call(MGR, 'GET', 'dashboard')).data;
ok(dash.serviceDue.some((s) => s.machine_id === dash.serviceDue[0].machine_id) && dash.lastDrill === null && dash.openConcerns.length >= 1, 'dashboard shows services due, drills and concerns');
await call(MGR, 'POST', 'r/machine_service', { machine_id: machine.id, done_on: '2025-06-01', kind: 'Scheduled service', done_by: 'Tech', next_due: '2099-01-01' });
ok(!(await call(MGR, 'GET', 'dashboard')).data.serviceDue.some((s) => s.machine_id === machine.id), 'a newer service clears the old due date');
ok((await call(MGR, 'GET', 'backup')).status === 403, 'only an admin can download a backup');
const bk = await fetch(`${BASE}/api/backup`, { headers: { 'X-Dev-User': ADMIN } });
const bkData = await bk.json();
ok(bk.headers.get('Content-Disposition').startsWith('attachment') && bkData.tables.incidents.length > 0, 'admin downloads a full backup');

console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
