// Safety registers. Most are the generic register screen with a few options.
import { RESOURCES, riskRating } from '../schema.js';
import { $, $$, api, esc, state, isManager, md, modal, toast, run, statusBadge, badge, fmtDate, fmtDateTime, userName, machineName, dueBadge, riskBadge,
  daysUntil, editRecord, fileLinks, downloadCsv } from '../ui.js';
import { register, linkedActions } from './register.js';
import { rerender } from '../router.js';
import { unLookup, guidesFor, openUnLookup, UN_DISCLAIMER, UN_TIH_ALERT, UN_WATER_ALERT } from '../un.js';

export const hazards = (el, params) => register(el, 'hazards', {
  title: 'Hazards and near misses', newLabel: 'Report a hazard or near miss',
  intro: 'See something unsafe, or have a close call? Report it here. It takes a minute, and nobody gets in trouble for reporting. Everyone can see these reports, so for bullying, harassment or anything personal use <a href="#/concerns">Confidential concerns</a> instead.',
  preset: () => (params.machine ? { machine_id: Number(params.machine), location: state.machines.find((m) => m.id === Number(params.machine))?.location || null } : {}),
  tabs: [{ label: 'Open', fn: (r) => r.status !== 'Closed' }, { label: 'Closed', fn: (r) => r.status === 'Closed' }, { label: 'All' }],
  row: (r) => ({ title: r.title, sub: `${esc(r.type)} · ${fmtDateTime(r.created_at)} · ${esc(userName(r.reported_by))}${r.machine_id ? ' · ' + esc(machineName(r.machine_id)) : ''}`, right: `${riskBadge(r)} ${statusBadge(r.status)}` }),
  before: (r) => { const k = riskRating(r.likelihood, r.consequence); return `<p>${statusBadge(r.status)} ${k ? badge(`${k.label} risk (score ${k.score})`, k.cls) : ''} <span class="muted">Reported by ${esc(userName(r.reported_by))}</span></p>`; },
  skip: ['status'],
  extra: (box, rec) => linkedActions(box, 'Hazard', rec),
  onCreated: () => toast('Thanks. Your report is now on the managers\' dashboard.'),
  empty: 'No reports here.',
}, params);

export const incidents = (el, params) => register(el, 'incidents', {
  newLabel: 'Report an incident',
  intro: `Record every injury, illness and incident, however small. ${isManager() ? `A death, serious injury or illness, or dangerous incident is <strong>notifiable</strong> and SafeWork SA must be told immediately:
<br>• Death or life-threatening: call <a href="tel:1800777209">1800 777 209</a> (24 hours).
    <br>• Other notifiable incidents: call <a href="tel:1300365255">1300 365 255</a> (business hours) or use the <a href="https://safework.sa.gov.au/notify" target="_blank" rel="noopener">online form</a>.
    <br>• Electric shock or gas incident: the Office of the Technical Regulator on <a href="tel:1800558811">1800 558 811</a>.
    <br>Do not disturb the site until SafeWork SA says you can, except to help someone or make it safe. If they ask for written notice, send it within 48 hours. Notifiable incident records are kept for at least 5 years and cannot be deleted.` : 'You can see the incidents you have reported. Managers see the full register.'}`,
  tabs: [{ label: 'Open', fn: (r) => r.status !== 'Closed' }, { label: 'Closed', fn: (r) => r.status === 'Closed' }, { label: 'All' }],
  row: (r) => ({ title: r.title, sub: `${esc(r.type)} · ${fmtDateTime(r.occurred_at)}${r.person_involved ? ' · ' + esc(r.person_involved) : ''}`,
    right: `${r.notifiable ? badge(r.regulator_notified_at ? 'Notifiable' : 'Notifiable: not yet reported', r.regulator_notified_at ? 'warn' : 'bad') : ''} ${statusBadge(r.status)}` }),
  extra: (box, rec) => linkedActions(box, 'Incident', rec),
  onCreated: () => toast('Incident recorded. It is on the managers\' dashboard. Tell your manager in person as well.'),
}, params);

export const actions = (el, params) => register(el, 'actions', {
  intro: 'Fixes that came out of a hazard report, incident, pre-start check or meeting. Each one has an owner and a due date, and stays here until it is done.',
  tabs: [{ label: 'Mine', fn: (r) => r.assigned_to === state.me.id && r.status !== 'Done' }, { label: 'All open', fn: (r) => r.status !== 'Done' }, { label: 'Done', fn: (r) => r.status === 'Done' }],
  row: (r) => ({ title: r.title, sub: `${esc(userName(r.assigned_to))} · from ${esc((r.source_type || 'other').toLowerCase())}`, right: r.status === 'Done' ? statusBadge('Done') : dueBadge(r.due_date, 7) }),
  extra: (box, rec) => { if (rec.source_id && ['Hazard', 'Incident'].includes(rec.source_type)) box.innerHTML = `<p><a data-close href="#/${rec.source_type === 'Hazard' ? 'hazards' : 'incidents'}/${rec.source_id}">Open the ${rec.source_type.toLowerCase()} this came from</a></p>`; },
  empty: 'No actions here.',
}, params);

export const licences = (el, params) => register(el, 'licences', {
  newLabel: 'Add a licence or ticket',
  intro: isManager() ? 'Forklift licences, first aid certificates, warden training and other tickets for the whole team. Anything expiring in the next 60 days shows on the dashboard.' : 'Add your licences and certificates here with a photo, so we know they are current.',
  row: (r) => ({ title: `${r.type}${r.description ? ' - ' + r.description : ''}`, sub: esc(userName(r.user_id)) + (r.verified ? ' · sighted' : ' · not yet sighted'), right: r.expires ? dueBadge(r.expires, 60) : badge('No expiry', 'mid') }),
  detailTitle: (r) => `${r.type}: ${userName(r.user_id)}`,
}, params);

export const testtag = async (el, params) => {
  const reg = await testtagRegister(el, params);
  if (isManager()) {
    $('.page-head .row', el).insertAdjacentHTML('beforeend', '<button data-import>Import report</button>');
    $('[data-import]', el).addEventListener('click', (e) => run(e.target, async () => (await import('./tagimport-ui.js')).openImport(reg.load)));
  }
  return reg;
};
const testtagRegister = (el, params) => register(el, 'testtag_items', {
  route: 'testtag', title: 'Test and tag and inspections', newLabel: 'Add item',
  intro: 'Electrical equipment, leads, safety switches, fire extinguishers and first aid kits that need regular testing. Items due in the next 30 days show on the dashboard. Managers can load the contractor\'s report with <strong>Import report</strong>. Frequencies follow AS/NZS 3760; confirm them with your test and tag contractor.',
  tabs: [{ label: 'Due or overdue', fn: (r) => r.status === 'In service' && (daysUntil(r.next_due) === null || daysUntil(r.next_due) <= 30) }, { label: 'All in service', fn: (r) => r.status === 'In service' }, { label: 'Out of service', fn: (r) => r.status !== 'In service' }],
  row: (r) => ({ title: r.name, sub: esc([r.kind, r.asset_no, r.location].filter(Boolean).join(' · ')), right: r.status === 'In service' ? dueBadge(r.next_due, 30, 'Never tested') : badge(r.status, 'bad') }),
  extra: async (box, rec, reopen) => {
    const tests = await api(`r/testtag_tests?item_id=${rec.id}`);
    box.innerHTML = `<h3>Test history</h3>${tests.length ? tests.map((t) => `<div class="item"><div><strong>${fmtDate(t.tested_on)}</strong><div class="muted">${esc(t.tested_by)}${t.notes ? ' · ' + esc(t.notes) : ''}</div></div><div class="right">${statusBadge(t.result)}</div></div>`).join('') : '<p class="muted">No tests recorded.</p>'}
      ${isManager() ? '<button class="primary" data-test>Record a test</button>' : ''}`;
    $('[data-test]', box)?.addEventListener('click', () => editRecord('testtag_tests', {}, { title: `Record a test: ${rec.name}`, preset: { item_id: rec.id }, onSaved: reopen,
      fields: RESOURCES.testtag_tests.fields.map((f) => (f.k === 'tested_on' ? { ...f, def: state.me.today } : f)) }));
  },
}, params);

export async function chemicals(el, params) {
  const add = (preset) => editRecord('chemicals', {}, { title: 'Add chemical', preset, onSaved: () => view.load() });
  const view = await register(el, 'chemicals', {
    intro: 'Every chemical on site with its safety data sheet (SDS). Read the SDS before you use a product for the first time. An SDS has to be replaced once it is 5 years old. Use <strong>Look up a UN number</strong> to see the emergency response for a dangerous good.',
    row: (r) => { const age = r.sds_date ? -daysUntil(r.sds_date) / 365 : null;
      return { title: r.name, sub: esc([r.un_number ? `UN ${r.un_number}` : '', r.dg_class ? `Class ${r.dg_class}` : '', r.used_for, r.location].filter(Boolean).join(' · ')),
        right: `${r.hazardous ? badge('Hazardous', 'warn') : ''} ${!r.sds ? badge('No SDS', 'bad') : age === null ? badge('No SDS date', 'warn') : age >= 5 ? badge('SDS out of date', 'bad') : ''}` }; },
    before: (r) => (r.sds ? `<p><a class="button primary" href="/api/files/${r.sds.id}" target="_blank">Open safety data sheet</a></p>` : '<div class="alert bad">No safety data sheet has been uploaded for this product.</div>'),
    extra: async (box, rec) => {
      if (!rec.un_number) return;
      const r = await unLookup(rec.un_number).catch((e) => ({ error: e.message }));
      if (r.error) { box.innerHTML = `<p class="muted">${esc(r.error)}</p>`; return; }
      box.innerHTML = `${r.entry.tih ? UN_TIH_ALERT : ''}${r.entry.water ? UN_WATER_ALERT : ''}${guidesFor(r, rec.erg_guide)}<p class="hint">${esc(UN_DISCLAIMER)}</p>`;
    },
  }, params);
  $('.page-head .row', el).insertAdjacentHTML('afterbegin', '<button data-unlookup>Look up a UN number</button>');
  $('[data-unlookup]', el).addEventListener('click', () => openUnLookup({ onAdd: add }));
  return view;
}

export async function emergency(el) {
  const [contacts, pages, drills] = await Promise.all([api('r/contacts'), api('r/pages?slug=emergency'), api('r/emergency_drills')]);
  const page = pages[0];
  const lastDrill = drills[0];
  const groups = {};
  for (const c of contacts) (groups[c.role] ||= []).push(c);
  el.innerHTML = `<div class="page-head"><h1>Emergency</h1>${isManager() ? '<div class="row"><button data-add>Add contact</button><button data-editpage>Edit plan</button></div>' : ''}</div>
    <a class="emergency-call" href="tel:000">Call 000 for police, fire or ambulance</a>
    ${Object.entries(groups).map(([role, list]) => `<h2>${esc(role)}${list.length > 1 && !/service/i.test(role) ? 's' : ''}</h2><div class="list">${list.map((c) => `<div class="item"><div><strong>${esc(c.name)}</strong>${c.notes ? `<div class="muted">${esc(c.notes)}</div>` : ''}</div>
      <div class="right">${c.phone ? `<a class="button" href="tel:${esc(c.phone.replace(/\s/g, ''))}">Call ${esc(c.phone)}</a>` : ''}${isManager() ? `<button class="small" data-editc="${c.id}">Edit</button>` : ''}</div></div>`).join('')}</div>`).join('')}
    ${page ? `<div class="card pad">${md(page.content)}${fileLinks(page.files)}<p><button class="small" data-planpdf>Download the plan as a PDF</button></p></div>` : ''}
    <h2>Emergency drills</h2>
    <p>${lastDrill ? `Last drill: ${fmtDate(lastDrill.held_on)} (${esc(lastDrill.kind.toLowerCase())}). ${daysUntil(lastDrill.held_on) < -365 ? badge('Over a year ago', 'bad') : ''}` : `${badge('No drill recorded', 'bad')} Run an evacuation drill at least once a year.`}
    <a href="#/drills">${isManager() ? 'Record or view drills' : 'View drills'}</a></p>`;
  $('[data-planpdf]', el)?.addEventListener('click', (e) => import('../pdf.js').then((p) => p.downloadRecord(e.target, 'pages', page)));
  $('[data-add]', el)?.addEventListener('click', () => editRecord('contacts', {}, { onSaved: () => rerender() }));
  $('[data-editpage]', el)?.addEventListener('click', () => editRecord('pages', page || {}, { title: 'Emergency plan', preset: page ? {} : { slug: 'emergency', title: 'Emergency plan', category: 'Emergency' }, onSaved: () => rerender() }));
  $$('[data-editc]', el).forEach((b) => b.addEventListener('click', () => {
    const c = contacts.find((x) => x.id === Number(b.dataset.editc));
    const d = editRecord('contacts', c, { onSaved: () => rerender() });
    $('.form-actions', d).insertAdjacentHTML('beforeend', '<button type="button" class="danger" data-delc>Delete</button>');
    $('[data-delc]', d).addEventListener('click', () => run(null, async () => { if (!confirm('Delete this contact?')) return; await api(`r/contacts/${c.id}`, { method: 'DELETE' }); d.close(); rerender(); }));
  }));
}

export const toolbox = async (el, params) => {
  let att = await api('toolbox/attendance');
  return register(el, 'toolbox_talks', {
    route: 'toolbox', newLabel: 'Record a toolbox talk',
    intro: 'Minutes of toolbox talks and safety meetings, with who attended. If you were there, open the talk and confirm your attendance.',
    after: async () => { att = await api('toolbox/attendance'); },
    row: (r) => { const mine = att.find((a) => a.talk_id === r.id && a.user_id === state.me.id); const n = att.filter((a) => a.talk_id === r.id).length;
      return { title: r.title, sub: `${fmtDate(r.held_on)} · ${n} attended`, right: mine && !mine.signed_at ? badge('Confirm attendance', 'warn') : mine ? badge('Attended', 'ok') : '' }; },
    extra: (box, rec, reopen) => {
      const list = att.filter((a) => a.talk_id === rec.id);
      const mine = list.find((a) => a.user_id === state.me.id);
      box.innerHTML = `<h3>Attendance</h3>${list.length ? `<ul>${list.map((a) => `<li>${esc(userName(a.user_id))} ${a.signed_at ? `<span class="muted">confirmed ${fmtDateTime(a.signed_at)}</span>` : '<span class="muted">marked present, not yet confirmed</span>'}</li>`).join('')}</ul>` : '<p class="muted">Nobody recorded yet.</p>'}
        <div class="row">${!mine?.signed_at ? '<button class="primary" data-attend>I attended this talk</button>' : ''}${isManager() ? '<button data-mark>Mark who attended</button>' : ''}</div>
        ${isManager() ? '<p><button data-action>Raise a corrective action from this talk</button></p>' : ''}`;
      $('[data-attend]', box)?.addEventListener('click', (e) => run(e.target, async () => { await api(`toolbox/${rec.id}/attend`, { method: 'POST' }); toast('Attendance confirmed'); reopen(); }));
      $('[data-action]', box)?.addEventListener('click', () => editRecord('actions', {}, { preset: { source_type: 'Toolbox talk', source_id: rec.id }, onSaved: () => toast('Action raised') }));
      $('[data-mark]', box)?.addEventListener('click', () => {
        const d = modal('Who attended?', `<form class="form">${state.users.filter((u) => u.active).map((u) => `<label class="check"><input type="checkbox" value="${u.id}" ${list.find((a) => a.user_id === u.id) ? 'checked' : ''}> ${esc(u.name)}</label>`).join('')}
          <div class="form-actions"><button class="primary" type="submit">Save</button><button type="button" data-close>Cancel</button></div></form>`);
        $('form', d).addEventListener('submit', (e) => { e.preventDefault(); run(e.submitter, async () => {
          await api(`toolbox/${rec.id}/attendance`, { method: 'PUT', body: { user_ids: $$('input:checked', d).map((c) => Number(c.value)) } }); d.close(); reopen(); }); });
      });
    },
  }, params);
};

export const policies = async (el, params) => {
  let acks = await api('policies/acks');
  let all = [];
  const acked = (p, uid = state.me.id) => acks.find((a) => a.policy_id === p.id && a.user_id === uid && a.version === (p.version || 1));
  if (isManager()) el.addEventListener('click', (e) => { if (e.target.closest('[data-ackgrid]')) ackGrid(all, acks, acked); });
  return register(el, 'policies', {
    intro: 'Company policies. Where a policy asks for it, read it and tap "I have read and understood" so there is a record.'
      + (isManager() ? ' <button data-ackgrid>Who has acknowledged</button>' : ''),
    after: async (rows) => { all = rows; acks = await api('policies/acks'); },
    tabs: isManager() ? [{ label: 'Current', fn: (r) => r.active }, { label: 'Drafts and retired', fn: (r) => !r.active }] : [{ label: 'Current', fn: (r) => r.active }],
    row: (r) => ({ title: r.title, sub: `${esc(r.category || '')} · version ${r.version || 1}`, right: !r.requires_ack ? '' : acked(r) ? badge('Acknowledged', 'ok') : badge('Please read', 'warn') }),
    skip: ['requires_ack', 'active'],
    extra: (box, rec, reopen) => {
      const mine = acked(rec);
      let html = '';
      if (rec.requires_ack) html += mine ? `<div class="alert ok">You acknowledged version ${mine.version} on ${fmtDateTime(mine.acked_at)}.</div>`
        : '<label class="check declare"><input type="checkbox" data-agree> I have read and understood this policy and agree to follow it.</label><p><button class="primary" data-ack>Acknowledge</button></p>';
      if (isManager() && rec.requires_ack) {
        const people = state.users.filter((u) => u.active);
        html += `<h3>Who has acknowledged version ${rec.version || 1}</h3><ul>${people.map((u) => { const a = acked(rec, u.id); return `<li>${esc(u.name)}: ${a ? fmtDateTime(a.acked_at) : '<strong class="text-bad">not yet</strong>'}</li>`; }).join('')}</ul><button data-ackcsv>Export acknowledgements</button>`;
      }
      box.innerHTML = html;
      $('[data-ack]', box)?.addEventListener('click', (e) => run(e.target, async () => {
        if (!$('[data-agree]', box).checked) throw new Error('Tick the box to confirm you have read it.');
        await api(`policies/${rec.id}/ack`, { method: 'POST' }); toast('Acknowledged'); reopen(); }));
      $('[data-ackcsv]', box)?.addEventListener('click', () => downloadCsv('policy-acknowledgements.csv', [['Policy', 'Version', 'Person', 'Acknowledged at'],
        ...acks.filter((a) => a.policy_id === rec.id).map((a) => [rec.title, a.version, userName(a.user_id), a.acked_at])]));
    },
  }, params);
};

// Manager overview: every active policy that needs acknowledging, against every active person.
// An acknowledgement of an older version counts as "old version", not done.
function ackGrid(rows, acks, acked) {
  const pols = rows.filter((p) => p.active && p.requires_ack);
  const people = state.users.filter((u) => u.active).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  const status = (p, u) => {
    const a = acked(p, u.id);
    if (a) return { ok: true, at: a.acked_at };
    const old = acks.filter((x) => x.policy_id === p.id && x.user_id === u.id).sort((x, y) => y.version - x.version)[0];
    return { ok: false, old };
  };
  const short = (t) => t.replace(/^Employee handbook /, 'Handbook ');
  const owing = people.map((u) => ({ u, n: pols.filter((p) => !status(p, u).ok).length }));
  const total = owing.reduce((t, o) => t + o.n, 0);
  const cell = (p, u) => {
    const s = status(p, u);
    if (s.ok) return `<td class="text-ok" title="${esc(fmtDateTime(s.at))}">&#10003;</td>`;
    return `<td class="text-bad" title="${s.old ? 'Acknowledged version ' + s.old.version + ' only' : 'Not yet'}">${s.old ? 'old version' : '&#10007;'}</td>`;
  };
  const d = modal('Who has acknowledged', !pols.length ? '<p class="empty">No active policies need acknowledging.</p>' : `
    <div class="alert ${total ? 'warn' : 'ok'}">${total ? `${total} acknowledgement${total === 1 ? '' : 's'} outstanding.` : 'Everyone is up to date.'}</div>
    <p>${owing.map((o) => `${esc(o.u.name || o.u.email)}: ${o.n ? `<strong class="text-bad">${o.n} to do</strong>` : '<span class="text-ok">all done</span>'}`).join(' &middot; ')}</p>
    <div class="scroll"><table class="matrix"><thead><tr><th>Policy (version)</th>${people.map((u) => `<th>${esc(u.name || u.email)}</th>`).join('')}</tr></thead>
    <tbody>${pols.map((p) => `<tr><th><a href="#/policies/${p.id}" data-close>${esc(short(p.title))}</a> (v${p.version || 1})</th>${people.map((u) => cell(p, u)).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="muted small">&#10003; acknowledged the current version (hover for the date). &#10007; not yet. "Old version" means they signed an earlier version and need to read it again.</p>
    <p><button data-gridcsv>Export all</button></p>`, { wide: true });
  $$('[data-close]', d).forEach((a) => a.addEventListener('click', () => d.close()));
  $('[data-gridcsv]', d)?.addEventListener('click', () => downloadCsv('policy-acknowledgements-all.csv', [['Policy', 'Current version', 'Person', 'Status', 'Acknowledged at'],
    ...pols.flatMap((p) => people.map((u) => { const s = status(p, u); return [p.title, p.version || 1, u.name || u.email,
      s.ok ? 'Acknowledged' : s.old ? `Old version (v${s.old.version})` : 'Not yet', s.ok ? s.at : s.old ? s.old.acked_at : '']; }))]));
}

export const handbook = (el, params) => register(el, 'pages', {
  route: 'handbook', title: 'Handbook', newLabel: 'Add a page',
  intro: 'How-to guides and general information: opening and closing up, who to call, how to book leave, IT help and anything else worth writing down once.',
  row: (r) => ({ title: r.title, sub: esc(r.category || '') }),
  skip: ['category'],
}, params);

export const notices = (el, params) => register(el, 'notices', {
  newLabel: 'Post a notice',
  row: (r) => ({ title: (r.pinned ? 'Pinned: ' : '') + r.title, sub: `${fmtDate(r.created_at)} · ${esc(userName(r.created_by))}`, right: r.expires && daysUntil(r.expires) < 0 ? badge('Expired', 'mid') : '' }),
  skip: ['pinned'],
}, params);

const residualBadge = (r) => { const k = riskRating(r.residual_likelihood, r.residual_consequence); return k ? badge(`${k.label} with controls`, k.cls) : ''; };

export const riskAssessments = (el, params) => register(el, 'risk_assessments', {
  route: 'risks', newLabel: 'Add a risk assessment',
  intro: 'Risks that are not tied to one machine: lifting paper stock and rolls, loading the guillotine, chemicals, noise, workload, working at height. The law says these risks must be managed. Writing the assessment down is how we show it was done. Talk to the people who do the task before you finish one.',
  tabs: [{ label: 'Current', fn: (r) => r.status === 'Current' }, { label: 'Drafts', fn: (r) => r.status === 'Draft' }, { label: 'Superseded', fn: (r) => r.status === 'Superseded' }, { label: 'All' }],
  preset: () => ({ assessed_by: state.me.id, assessed_on: state.me.today }),
  row: (r) => ({ title: r.title, sub: esc([r.category, r.location, machineName(r.machine_id)].filter(Boolean).join(' · ')), right: `${residualBadge(r) || riskBadge(r)} ${r.status === 'Current' && r.review_date ? dueBadge(r.review_date, 60) : statusBadge(r.status)}` }),
  before: (r) => `<p>${riskBadge(r) ? 'Before controls: ' + riskBadge(r) : ''} ${residualBadge(r)}</p>`,
  extra: (box, rec) => linkedActions(box, 'Risk assessment', rec),
  empty: 'No risk assessments here.',
}, params);

export const serviceLog = (el, params) => register(el, 'machine_service', {
  route: 'service', title: 'Machine service log', newLabel: 'Record a service or inspection',
  intro: 'Services, repairs, inspections and guard checks for each machine, done the way the manufacturer says by someone competent. The next due date shows on the dashboard. You can also add these from a machine\'s page.',
  preset: () => ({ done_on: state.me.today, ...(params.machine ? { machine_id: Number(params.machine) } : {}) }),
  row: (r) => ({ title: `${machineName(r.machine_id) || 'Removed machine'}: ${r.kind}`, sub: `${fmtDate(r.done_on)} · ${esc(r.done_by)}`, right: r.next_due ? dueBadge(r.next_due, 30) : '' }),
  detailTitle: (r) => `${machineName(r.machine_id)}: ${r.kind}`,
}, params);

export const drills = (el, params) => register(el, 'emergency_drills', {
  route: 'drills', newLabel: 'Record a drill',
  intro: 'Evacuation and other emergency drills. The emergency plan has to be tested, so run at least one a year and write down what went wrong. Raise a corrective action for anything that needs fixing.',
  preset: () => ({ held_on: state.me.today, warden_id: state.me.id }),
  row: (r) => ({ title: `${r.kind}${r.scenario ? ': ' + r.scenario : ''}`, sub: `${fmtDate(r.held_on)}${r.minutes ? ` · ${r.minutes} minutes` : ''}${r.people ? ` · ${r.people} people` : ''}`, right: r.issues ? badge('Problems found', 'warn') : badge('No problems', 'ok') }),
  detailTitle: (r) => `${r.kind} drill, ${fmtDate(r.held_on)}`,
  extra: (box, rec) => linkedActions(box, 'Emergency drill', rec),
}, params);

const over = (r) => (Number(r.laeq) >= 85 || Number(r.peak) >= 140);
export const noise = (el, params) => register(el, 'noise_assessments', {
  route: 'noise', title: 'Noise', newLabel: 'Add a noise measurement',
  intro: `The workplace exposure standard for noise is an average of 85 dB(A) over an 8-hour shift, or a peak of 140 dB(C). Above that, noise must be reduced, and anyone who often has to wear hearing protection needs a hearing test within 3 months of starting and at least every 2 years. Get a competent person to measure the noisy areas and attach their report. ${isManager() ? '<a href="#/hearing">Hearing test register</a>.' : '<a href="#/hearing">Your hearing tests</a>.'}`,
  row: (r) => ({ title: r.area, sub: `${fmtDate(r.assessed_on)}${r.laeq ? ` · ${r.laeq} dB(A)` : ''}${r.peak ? ` · peak ${r.peak} dB(C)` : ''}${r.machine_id ? ' · ' + esc(machineName(r.machine_id)) : ''}`,
    right: over(r) ? badge('Over the standard', 'bad') : r.laeq || r.peak ? badge('Under the standard', 'ok') : '' }),
  extra: (box, rec) => linkedActions(box, 'Noise assessment', rec),
}, params);

export const hearing = (el, params) => register(el, 'hearing_tests', {
  route: 'hearing', title: 'Hearing tests', newLabel: 'Record a hearing test',
  intro: isManager() ? 'Hearing test (audiometric) records. Required for anyone who often has to wear hearing protection because noise is over the standard: a baseline within 3 months of starting, then at least every 2 years. These are health records, so staff only see their own.' : 'Your hearing test results. Only you and managers can see these.',
  row: (r) => ({ title: userName(r.user_id), sub: `${esc(r.kind.split(' (')[0])} · ${fmtDate(r.tested_on)}${r.result ? ' · ' + esc(r.result) : ''}`, right: r.next_due ? dueBadge(r.next_due, 60) : '' }),
  detailTitle: (r) => `Hearing test: ${userName(r.user_id)}`,
}, params);

export const concerns = (el, params) => register(el, 'concerns', {
  title: 'Confidential concerns', newLabel: 'Raise a concern',
  intro: isManager() ? 'Reports about bullying, harassment, workload, fatigue, aggression or conflict. Only managers and the person who raised a concern can see it. Act promptly, keep it confidential, and record what you did in the outcome. These are psychosocial hazards, and the law treats them like any other hazard.'
    : 'Worried about bullying, harassment, sexual harassment, workload, long hours, aggression or conflict at work? Tell us here. Only managers can see what you write, plus you. Nobody will be treated badly for raising a concern in good faith. If it is about a manager, you can also go straight to the owner.',
  tabs: [{ label: 'Open', fn: (r) => r.status !== 'Closed' }, { label: 'Closed', fn: (r) => r.status === 'Closed' }, { label: 'All' }],
  row: (r) => ({ title: r.kind, sub: `${fmtDateTime(r.created_at)}${isManager() ? ' · ' + esc(userName(r.reported_by)) : ''}`, right: statusBadge(r.status) }),
  detailTitle: (r) => r.kind,
  onCreated: () => toast('Thank you. A manager will follow this up with you.'),
  empty: 'Nothing here.',
}, params);
