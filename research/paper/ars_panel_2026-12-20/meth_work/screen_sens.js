const C = require('C:/Users/manoj/OneDrive/Desktop/MAN-CLI/termassist/research/experiments/phase1_common.js');
const D1 = C.load('v0.1'), D = C.load('v0.2');
const v1ids = new Set(D1.ids);
const added = D.ids.filter(id => !v1ids.has(id) && D.isOOD(id));
const addedAmb = D.ids.filter(id => !v1ids.has(id) && !D.isOOD(id));
const { rawOf, hitOf } = D.variants.baseline_confidence;
const res = {};
for (const [name, excl] of [['v0.2_noncontrol', new Set()], ['v0.2_noncontrol_minus_35_added_OOD', new Set(added)], ['v0.2_noncontrol_minus_all_59_added', new Set([...added, ...addedAmb])]]) {
  const keep = id => !D.isCanonical(id) && !excl.has(id);
  const opt = { fitFilter: keep, evalFilter: keep };
  const raw = C.nestedCalibrate(D, 'baseline_confidence', 'none', opt).after;
  const iso = C.nestedCalibrate(D, 'baseline_confidence', 'isotonic', opt).after;
  res[name] = { n: raw.length, ece_raw: +C.eceOf(raw).toFixed(4), ece_iso: +C.eceOf(iso).toFixed(4), reduction: +(1 - C.eceOf(iso)/C.eceOf(raw)).toFixed(4) };
}
const addedConf = added.map(id => rawOf.get(id));
res.added_ood = { n: added.length, n_added_amb: addedAmb.length, conf_max: Math.max(...addedConf), conf_eq0: addedConf.filter(c=>c===0).length, conf_ge_0p9: addedConf.filter(c=>c>=0.9).length };
const orig = D.ids.filter(id => v1ids.has(id) && D.isOOD(id)).map(id => rawOf.get(id));
res.orig_ood_v02 = { n: orig.length, conf_ge_0p9: orig.filter(c=>c>=0.9).length, conf_eq1: orig.filter(c=>c===1).length };
require('fs').writeFileSync('C:/Users/manoj/AppData/Local/Temp/claude/s/599814495774/scratchpad/panel/meth_work/screen_sens_out.json', JSON.stringify(res,null,2));
console.log(JSON.stringify(res,null,2));
