// UN number lookup for the chemical register.
// Data: public/data/un-numbers.json, built by scripts/build-un-data.mjs from the Emergency Response Guidebook 2024
// (ERG2024), adapted for Australia. It gives the material names and response guide for each UN number.
// It does not give the class or packing group: those come from section 14 of the product's SDS.
import { $, esc, modal, toast, run, isManager, LOOKUPS } from './ui.js';

const DISCLAIMER = 'A UN number covers a group of substances, not your exact product. This is general emergency information for that group. The product\'s own safety data sheet (SDS) is the authority: take the class and packing group from section 14 of the SDS, and the first aid from section 4.';
const TIH = '<div class="alert bad"><strong>Toxic by inhalation.</strong> A spill or leak can need a large evacuation distance. Call 000 and move everyone upwind.</div>';
const WATER = '<div class="alert warn"><strong>Reacts with water</strong> and can give off toxic gas. Do not put water on a spill unless the SDS says to.</div>';

let dataPromise = null;
export function loadUnData() {
  dataPromise ??= fetch('/data/un-numbers.json').then((r) => {
    if (!r.ok || !(r.headers.get('Content-Type') || '').includes('json')) throw new Error('Could not load the UN number list. Check your connection and try again.');
    return r.json();
  }).catch((e) => { dataPromise = null; throw e; });
  return dataPromise;
}

// "UN 1263", "un1263", "1263" all become "1263".
export const normaliseUn = (s) => { const m = String(s || '').toUpperCase().replace(/\s+/g, '').match(/^(?:UN)?(\d{4})$/); return m ? m[1] : null; };

export async function unLookup(input) {
  const un = normaliseUn(input);
  if (!un) return { error: 'Enter a 4-digit UN number, for example 1263.' };
  const data = await loadUnData();
  const entry = data.un[un];
  if (!entry) return { error: `UN ${un} is not in the list. Check the number in section 14 of the SDS. If the SDS says the product is not dangerous goods, it has no UN number.` };
  return { un, entry, data };
}

const itemsHtml = (items) => {
  let out = '<ul>';
  for (const i of items) {
    if (typeof i === 'object') out += `</ul><p class="erg-sub">${esc(i.sub)}</p><ul>`;
    else if (i.startsWith('- ')) out += `<li class="erg-indent">${esc(i.slice(2))}</li>`;
    else out += `<li>${esc(i)}</li>`;
  }
  return (out + '</ul>').replace(/<ul><\/ul>/g, '');
};

export function guideHtml(guideNo, guide, { open = false, source = '' } = {}) {
  if (!guide) return '';
  return `<details class="section card erg" ${open ? 'open' : ''}><summary>Emergency response guide ${esc(guideNo)}: ${esc(guide.title)}</summary><div class="pad">
    <div class="alert bad"><strong>In an emergency call 000.</strong> For poisoning or exposure advice call the Poisons Information Centre on 13 11 26 (24 hours).</div>
    ${guide.sections.map((s) => `<h3>${esc(s.h)}</h3>${s.parts.map((p) => `${p.h ? `<h4>${esc(p.h)}</h4>` : ''}${itemsHtml(p.items)}`).join('')}`).join('')}
    <p class="muted small">Source: ${esc(source || 'Emergency Response Guidebook 2024 (ERG2024), adapted for Australia.')} It is written for emergency services at a transport incident. Follow your own emergency plan and the SDS first.</p>
  </div></details>`;
}

// Response guide(s) for a lookup result. Most UN numbers have one guide; a few names under one number use different guides.
export function guidesFor(r, onlyGuide) {
  const nos = onlyGuide ? [onlyGuide] : [...new Set(r.entry.names.map((n) => n.g))];
  return nos.map((g, i) => guideHtml(g, r.data.guides[g], { open: i === 0 && nos.length === 1, source: r.data.source })).join('');
}

function resultHtml(r) {
  const { un, entry } = r;
  const multi = new Set(entry.names.map((n) => n.g)).size > 1;
  return `<div class="un-result">
    <h3>UN ${esc(un)}</h3>
    <ul>${entry.names.map((n) => `<li><strong>${esc(n.n)}</strong>${multi ? ` <span class="muted">(guide ${esc(n.g)})</span>` : ''}${n.p ? ' <span class="badge warn">Can polymerise when heated</span>' : ''}</li>`).join('')}</ul>
    ${entry.tih ? TIH : ''}${entry.water ? WATER : ''}
    <p class="hint">${esc(DISCLAIMER)}</p>
    ${guidesFor(r)}
  </div>`;
}

// Standalone search screen: look up a UN number, read the response guide, optionally add a product to the register.
export function openUnLookup({ onAdd } = {}) {
  const d = modal('Look up a UN number', `<form class="row" data-unform><input type="search" inputmode="numeric" name="un" placeholder="UN number, for example 1263" aria-label="UN number" autocomplete="off"><button class="primary">Look up</button></form>
    <div data-unout><p class="muted">The UN number is in section 14 of the safety data sheet, and on the label or diamond of most dangerous goods.</p></div>`, { wide: true });
  const out = $('[data-unout]', d);
  $('[data-unform]', d).addEventListener('submit', (e) => {
    e.preventDefault();
    run($('button', e.target), async () => {
      const r = await unLookup(e.target.elements.un.value);
      if (r.error) { out.innerHTML = `<div class="alert warn">${esc(r.error)}</div>`; return; }
      out.innerHTML = resultHtml(r) + (onAdd && isManager() ? `<div class="form-actions"><button class="primary" data-unadd>Add a product with UN ${esc(r.un)} to the register</button></div>` : '');
      $('[data-unadd]', out)?.addEventListener('click', () => pick(r, (preset) => { d.close(); onAdd(preset); }));
    });
  });
  return d;
}

const presetFrom = (r, n) => ({ un_number: r.un, shipping_name: n.n, erg_guide: n.g, hazardous: 1 });

// When a UN number covers more than one name, ask which one matches section 14 of the SDS.
function pick(r, done) {
  const names = r.entry.names;
  if (names.length === 1) return done(presetFrom(r, names[0]));
  const d = modal(`UN ${r.un}: which name is on the SDS?`, `<p>This UN number covers more than one material. Pick the name closest to the one in section 14 of your SDS.</p>
    <div class="list">${names.map((n, i) => `<button type="button" class="item" data-opt="${i}"><div><strong>${esc(n.n)}</strong><div class="muted">Response guide ${esc(n.g)}: ${esc(r.data.guides[n.g]?.title || '')}</div></div></button>`).join('')}</div>`);
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-opt]'); if (b) { d.close(); done(presetFrom(r, names[Number(b.dataset.opt)])); } });
}

// "Look up" button next to the UN number field in the chemical form.
LOOKUPS.un = async (form, input) => {
  const r = await unLookup(input.value);
  if (r.error) throw new Error(r.error);
  pick(r, (preset) => {
    for (const [k, v] of Object.entries(preset)) {
      const el = form.elements[k];
      if (!el) continue;
      if (el.type === 'checkbox') el.checked = !!v; else el.value = v ?? '';
    }
    if (form.elements.name && !form.elements.name.value) form.elements.name.value = preset.shipping_name;
    toast(`Filled in from UN ${r.un}. Check it against the SDS before saving.`);
  });
};

export { DISCLAIMER as UN_DISCLAIMER, TIH as UN_TIH_ALERT, WATER as UN_WATER_ALERT };
