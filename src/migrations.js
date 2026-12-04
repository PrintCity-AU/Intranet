// Database setup. The app creates and upgrades its own tables on first request,
// so there is no SQL to run by hand in the Cloudflare dashboard.
import { RESOURCES } from '../public/js/schema.js';
import { SEED_MACHINES } from './seed-machines.js';
import { HANDBOOK_SECTIONS, HANDBOOK_CONFIDENTIALITY, HANDBOOK_CATEGORY, LEAVE_REQUEST_OLD, LEAVE_REQUEST_NEW } from './handbook.js';

const INT_TYPES = ['bool', 'user', 'machine'];
const colType = (t) => (INT_TYPES.includes(t) ? 'INTEGER' : t === 'number' ? 'NUMERIC' : 'TEXT');

// Hand-written tables (records that need tighter control than the generic registers).
const CORE = [
  `CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)`,
  `CREATE TABLE IF NOT EXISTS users (
     id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, name TEXT, role TEXT NOT NULL DEFAULT 'staff',
     position TEXT, department TEXT, phone TEXT, manager_id INTEGER, start_date TEXT, active INTEGER NOT NULL DEFAULT 1,
     emergency_name TEXT, emergency_phone TEXT, created_at TEXT, last_seen TEXT)`,
  `CREATE TABLE IF NOT EXISTS files (
     id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT NOT NULL, name TEXT, type TEXT, size INTEGER, uploaded_by INTEGER, created_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS audit_log (
     id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, action TEXT, entity TEXT, entity_id INTEGER, detail TEXT, at TEXT)`,
  `CREATE TABLE IF NOT EXISTS training_attempts (
     id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, module_id INTEGER NOT NULL, module_version INTEGER,
     score INTEGER, passed INTEGER, at TEXT)`,
  `CREATE TABLE IF NOT EXISTS training_records (
     id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, module_id INTEGER NOT NULL, module_version INTEGER,
     quiz_score INTEGER, quiz_passed_at TEXT, declared_at TEXT, status TEXT NOT NULL,
     signed_off_by INTEGER, signed_off_at TEXT, observed TEXT, signoff_notes TEXT, expires_at TEXT,
     revoked_by INTEGER, revoked_at TEXT, revoke_reason TEXT)`,
  `CREATE INDEX IF NOT EXISTS idx_training_records_user ON training_records(user_id, module_id)`,
  `CREATE TABLE IF NOT EXISTS prestart_checks (
     id INTEGER PRIMARY KEY AUTOINCREMENT, machine_id INTEGER NOT NULL, user_id INTEGER NOT NULL, results TEXT,
     all_ok INTEGER, notes TEXT, hazard_id INTEGER, created_at TEXT)`,
  `CREATE INDEX IF NOT EXISTS idx_prestart_machine ON prestart_checks(machine_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS toolbox_attendance (
     talk_id INTEGER NOT NULL, user_id INTEGER NOT NULL, signed_at TEXT, marked_by INTEGER, PRIMARY KEY (talk_id, user_id))`,
  `CREATE TABLE IF NOT EXISTS policy_acks (
     id INTEGER PRIMARY KEY AUTOINCREMENT, policy_id INTEGER NOT NULL, user_id INTEGER NOT NULL, version INTEGER, acked_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS uniform_orders (
     id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'Pending', notes TEXT,
     lines TEXT, total NUMERIC, decided_by INTEGER, decided_at TEXT, decision_note TEXT, created_at TEXT, updated_at TEXT)`,
];

const OLD_EMERGENCY_PLAN = '## In an emergency\n\n1. Raise the alarm and warn people nearby.\n2. Call **000** if anyone is in danger.\n3. Leave by the nearest safe exit and go to the assembly point.\n4. Do not go back inside until a warden says it is safe.\n\n*Edit this page to add your assembly point, evacuation maps, first aid kit and fire extinguisher locations.*';

// Covers what WHS Regulation 43 asks an emergency plan to include. The blanks are for a manager to fill in.
const EMERGENCY_PLAN = `## In an emergency

1. Raise the alarm and warn people nearby.
2. Call **000** if anyone is in danger. Say the address: **[street address, suburb]**.
3. Leave by the nearest safe exit and go to the assembly point.
4. The chief warden checks everyone is accounted for, using the day's staff and visitor list.
5. Do not go back inside until the chief warden or emergency services say it is safe.

## Who is in charge

- Chief warden: **[name]**. If they are away: **[name]**.
- Wardens and first aiders are listed above, with their phone numbers.
- The chief warden meets the fire brigade at **[front gate / street entrance]** and tells them who is missing and what chemicals are on site.

## Assembly point

**[Describe exactly where, for example: footpath opposite the front gate.]** Attach an evacuation map to this page.

## Fire

- Only fight a fire if it is small, you are trained, and you have a clear way out.
- Extinguishers: **[locations and types]**. Fire blanket: **[location]**.
- Shut the door behind you to slow the fire.

## Injury or medical emergency

- Call a first aider. First aid kits: **[locations]**. Eye wash: **[location]**. Defibrillator: **[location, or nearest public one]**.
- For a serious injury, call 000 first.
- Do not move the injured person unless they are in danger.
- After a serious injury, keep the area as it is and tell a manager. It may have to be reported to SafeWork SA.

## Chemical spill

- Move people away and stop the spill if it is safe to do so. Spill kit: **[location]**.
- Check the safety data sheet in the Chemicals register for clean-up and first aid.
- For a large spill, fire or fumes, evacuate and call 000.
- Poisons Information Centre: 13 11 26.

## Shutting down

- Main power isolator: **[location]**. Gas isolator, if any: **[location]**.
- Press the emergency stop on any running machine as you leave, if it is safe to.

## Testing the plan

- Run an evacuation drill at least once a year, and record it under Emergency drills.
- Show every new starter this page and the assembly point in their first week.
- Review this plan after every drill, emergency or change to the building.`;

const SEED = [
  [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) VALUES (?,?,?,?,?,?)`,
    ['Police, fire, ambulance', 'Emergency service', '000', 'Life-threatening emergencies', 1]],
  [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) VALUES (?,?,?,?,?,?)`,
    ['Poisons Information Centre', 'Emergency service', '13 11 26', '24 hours', 2]],
  [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) VALUES (?,?,?,?,?,?)`,
    ['SafeWork SA - death or life-threatening incident', 'Emergency service', '1800 777 209', '24 hours', 3]],
  [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) VALUES (?,?,?,?,?,?)`,
    ['SafeWork SA - other notifiable incidents', 'Emergency service', '1300 365 255', 'Business hours. Or use the online form at safework.sa.gov.au/notify', 4]],
  [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) VALUES (?,?,?,?,?,?)`,
    ['Office of the Technical Regulator - electric shock or gas incident', 'Emergency service', '1800 558 811', 'Electrical and gas incidents', 5]],
  [`INSERT INTO pages (title, category, slug, content, created_at) VALUES (?,?,?,?,?)`,
    ['Emergency plan', 'Emergency', 'emergency', EMERGENCY_PLAN]],
];

const BULLYING_POLICY = `**Draft. A manager must review this, talk it through with staff, then tick "Active".**

## What this policy covers

Bullying, harassment, sexual harassment, aggression and other behaviour that can cause psychological harm at work. It applies to everyone at Print City, and to how we treat customers, visitors and contractors.

## What is not acceptable

- Repeated unreasonable behaviour towards a person or group that creates a risk to health and safety (bullying).
- Unwelcome conduct because of a person's sex, race, age, disability or other attribute (harassment).
- Unwelcome sexual advances, requests, comments, jokes, images or touching (sexual harassment).
- Threats, intimidation or violence.

Reasonable management action, such as fair feedback on work or a roster change, is not bullying.

## What to do

- If you feel safe to, tell the person the behaviour is not OK.
- Report it to a manager in person, or use **Confidential concerns** on the intranet. Only managers can see those reports.
- If the concern is about a manager, raise it with **[owner's name]** directly.
- You can also contact SafeWork SA on 1300 365 255.

## What we will do

- Take every report seriously, act promptly and keep it as confidential as we can.
- Not treat anyone badly for raising a concern in good faith.
- Look at work design too: workload, hours, conflict and isolation are hazards we manage like any other.`;

const ISSUE_POLICY = `**Draft. Under WHS law this procedure has to be agreed with workers. Talk it through at a toolbox talk, adjust it, then tick "Active".**

## Raising a health and safety issue

1. Tell your supervisor or manager as soon as you can, or report it in the intranet under Hazards. For something personal, use Confidential concerns.
2. The manager talks with you (and the health and safety representative, if we have one) about what the issue is and what could fix it.
3. We agree on what will be done and by when. It goes on the intranet as a corrective action with an owner and a due date.
4. The manager tells you the outcome. If you are not satisfied, either of us can ask the owner, **[owner's name]**, to step in.
5. If it still cannot be resolved, either party can ask SafeWork SA to assist (1300 365 255).

## Stopping unsafe work

If you believe work would expose you to a serious risk from an immediate or imminent hazard, you can stop that work. Tell your manager straight away. You may be given other suitable work in the meantime.

## Health and safety representatives

Any worker can ask for a health and safety representative to be elected. If one is elected, their name is shown on the Emergency page and this procedure is updated to include them.`;

const ASBESTOS_PAGE = `If our building was built before 31 December 2003, the law requires an asbestos register for the workplace, kept where workers can see it.

- Ask the landlord or building owner for the asbestos register and attach it to this page.
- If there is none, a competent person needs to inspect and prepare one.
- If the building was built in 2004 or later, write that here with the source (for example the lease or council records), and no register is needed.

**Building built in:** [year]
**Register attached:** [yes / no / not needed]`;

// Draft machine pages and induction modules. Skips any machine or module whose name already exists, so nothing
// a manager has entered is overwritten. Modules start inactive: staff cannot take them until a manager has
// reviewed the content and ticked "Active".
const MACHINE_COLS = ['name', 'make_model', 'serial_no', 'category', 'status', 'risk_level', 'authorised_only', 'content_source',
  'description', 'source_notes', 'hazards', 'ppe', 'sop', 'safe_work', 'shutdown', 'emergency', 'prestart_items'];
const MODULE_COLS = ['title', 'summary', 'content', 'quiz', 'practical_items'];
const val = (v) => (Array.isArray(v) ? JSON.stringify(v) : v ?? null);
const machineSeedSteps = () => SEED_MACHINES.flatMap((m) => [
  [`INSERT INTO machines (${MACHINE_COLS.join(', ')}, created_at) SELECT ${MACHINE_COLS.map(() => '?').join(',')},? WHERE NOT EXISTS (SELECT 1 FROM machines WHERE name=?)`,
    [...MACHINE_COLS.map((k) => val(m[k])), '$now', m.name]],
  [`INSERT INTO training_modules (${MODULE_COLS.join(', ')}, machine_id, pass_mark, version, active, created_at)
      SELECT ${MODULE_COLS.map(() => '?').join(',')}, (SELECT id FROM machines WHERE name=? ORDER BY id LIMIT 1), 100, 1, 0, ?
      WHERE NOT EXISTS (SELECT 1 FROM training_modules WHERE title=?)`,
    [...MODULE_COLS.map((k) => val(m.module[k])), m.name, '$now', m.module.title]],
]);

// One-off data fixes for databases that were seeded by an earlier version. Each runs once.
const FIXES = {
  'safework-numbers-2026-12': [
    [`UPDATE contacts SET name='SafeWork SA - death or life-threatening incident', notes='24 hours' WHERE phone='1800 777 209' AND name='SafeWork SA - notifiable incidents'`, []],
    [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM contacts WHERE phone='1300 365 255')`,
      ['SafeWork SA - other notifiable incidents', 'Emergency service', '1300 365 255', 'Business hours. Or use the online form at safework.sa.gov.au/notify', 4, '$now']],
    [`INSERT INTO contacts (name, role, phone, notes, sort, created_at) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM contacts WHERE phone='1800 558 811')`,
      ['Office of the Technical Regulator - electric shock or gas incident', 'Emergency service', '1800 558 811', 'Electrical and gas incidents', 5, '$now']],
  ],
  'emergency-plan-template-2026-12': [
    [`UPDATE pages SET content=?, updated_at=? WHERE slug='emergency' AND content=?`, [EMERGENCY_PLAN, '$now', OLD_EMERGENCY_PLAN]],
  ],
  'draft-policies-2026-12': [
    [`INSERT INTO policies (title, category, content, version, requires_ack, active, created_at) SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM policies WHERE title=?)`,
      ['Bullying, harassment and sexual harassment', 'Health and safety', BULLYING_POLICY, 1, 1, 0, '$now', 'Bullying, harassment and sexual harassment']],
    [`INSERT INTO policies (title, category, content, version, requires_ack, active, created_at) SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM policies WHERE title=?)`,
      ['Health and safety issue resolution', 'Health and safety', ISSUE_POLICY, 1, 1, 0, '$now', 'Health and safety issue resolution']],
    [`INSERT INTO pages (title, category, content, created_at) SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM pages WHERE title=?)`,
      ['Asbestos register', 'Safety', ASBESTOS_PAGE, '$now', 'Asbestos register']],
  ],
  'machine-safety-drafts-2026-12': machineSeedSteps(),
  // Employee handbook sections as inactive policies that need acknowledgement. Skips any title that exists.
  'employee-handbook-2026-12': HANDBOOK_SECTIONS.map((h) => [
    `INSERT INTO policies (title, category, content, version, requires_ack, active, created_at) SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM policies WHERE title=?)`,
    [h.title, HANDBOOK_CATEGORY, h.content, 1, 1, 0, '$now', h.title],
  ]),
  // Ryan approved the handbook on 2026-12-03: take the draft line off each section and switch it on.
  // Only touches sections that are still inactive, so a section someone has switched off since stays off.
  'activate-handbook-2026-12': HANDBOOK_SECTIONS.map((h) => [
    `UPDATE policies SET content=REPLACE(content, ?, ''), active=1, updated_at=? WHERE title=? AND active=0`,
    [h.content.split('\n\n')[0] + '\n\n', '$now', h.title],
  ]),
  // Ryan chose on 2026-12-03 to say leave is requested in Xero. Raising the version asks staff to acknowledge
  // section 04 again. Only runs where the old sentence is still there, so a hand-edited section is left alone.
  'handbook-leave-xero-2026-12': [
    [`UPDATE policies SET content=REPLACE(content, ?, ?), version=COALESCE(version, 1) + 1, updated_at=? WHERE title=? AND instr(content, ?) > 0`,
      [LEAVE_REQUEST_OLD, LEAVE_REQUEST_NEW, '$now', 'Employee handbook 04: Leave', LEAVE_REQUEST_OLD]],
  ],
  // Section 15 (confidentiality), added 2026-12-04. Starts inactive with the draft line until it has been
  // reviewed; a manager deletes that line and ticks "Active" on Policies. Skips the title if it exists.
  'handbook-confidentiality-2026-12': [
    [`INSERT INTO policies (title, category, content, version, requires_ack, active, created_at) SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM policies WHERE title=?)`,
      [HANDBOOK_CONFIDENTIALITY.title, HANDBOOK_CATEGORY, HANDBOOK_CONFIDENTIALITY.content, 1, 1, 0, '$now', HANDBOOK_CONFIDENTIALITY.title]],
  ],
};

async function ensureResourceTables(db) {
  for (const [name, res] of Object.entries(RESOURCES)) {
    await db.prepare(
      `CREATE TABLE IF NOT EXISTS ${name} (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT, created_by INTEGER, updated_at TEXT)`
    ).run();
    const info = await db.prepare(`PRAGMA table_info(${name})`).all();
    const have = new Set(info.results.map((r) => r.name));
    for (const fld of res.fields) {
      if (!have.has(fld.k)) await db.prepare(`ALTER TABLE ${name} ADD COLUMN ${fld.k} ${colType(fld.type)}`).run();
    }
  }
}

const SCHEMA_SIG = (() => {
  const s = JSON.stringify(Object.entries(RESOURCES).map(([n, r]) => [n, r.fields.map((x) => x.k + ':' + x.type)])) + CORE.join('') + Object.keys(FIXES).join();
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return 'v1-' + h.toString(36);
})();

let ready = null;
export function ensureSchema(db) {
  if (!ready) {
    ready = (async () => {
      let current = null;
      try {
        current = (await db.prepare(`SELECT value FROM meta WHERE key='schema'`).first())?.value;
      } catch (e) { /* first run: meta does not exist yet */ }
      if (current === SCHEMA_SIG) return;
      for (const sql of CORE) await db.prepare(sql).run();
      await ensureResourceTables(db);
      const seeded = await db.prepare(`SELECT value FROM meta WHERE key='seeded'`).first();
      if (!seeded) {
        const now = new Date().toISOString();
        for (const [sql, args] of SEED) await db.prepare(sql).bind(...args, now).run();
        await db.prepare(`INSERT INTO meta (key, value) VALUES ('seeded', ?)`).bind(now).run();
      }
      for (const [name, steps] of Object.entries(FIXES)) {
        const key = 'fix:' + name;
        if (await db.prepare(`SELECT value FROM meta WHERE key=?`).bind(key).first()) continue;
        const now = new Date().toISOString();
        for (const [sql, args] of steps) await db.prepare(sql).bind(...args.map((a) => (a === '$now' ? now : a))).run();
        await db.prepare(`INSERT INTO meta (key, value) VALUES (?, ?)`).bind(key, now).run();
      }
      await db.prepare(`INSERT INTO meta (key, value) VALUES ('schema', ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value`).bind(SCHEMA_SIG).run();
    })().catch((e) => { ready = null; throw e; });
  }
  return ready;
}
