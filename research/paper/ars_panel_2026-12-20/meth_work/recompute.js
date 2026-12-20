const C = require('C:/Users/manoj/OneDrive/Desktop/MAN-CLI/termassist/research/experiments/phase1_common.js');
const out = {};
for (const v of ['v0.1','v0.2']) {
  const D = C.load(v);
  const rep = D.repro;
  const st = {}; rep.forEach(r => st[r.evaluation.status] = (st[r.evaluation.status]||0)+1);
  const correctSet = ['CORRECT','AMBIGUOUS_CORRECT','OOD_CORRECT_REJECTION'];
  const acc = rep.filter(r => correctSet.includes(r.evaluation.status)).length;
  const wrong = rep.filter(r => !correctSet.includes(r.evaluation.status));
  const wrongConf = wrong.map(r => r.actual.confidence);
  const meanWrong = wrongConf.reduce((a,b)=>a+b,0)/wrongConf.length;
  const at100 = wrongConf.filter(c=>c===100).length;
  const wrongCanon = wrong.filter(r => D.isCanonical(r.id)).length;
  // raw ECE, controls excluded
  const { rawOf, hitOf } = D.variants.baseline_confidence;
  const ids = D.ids.filter(id => !D.isCanonical(id));
  const raw = ids.map(id => ({ conf: rawOf.get(id), hit: hitOf.get(id) }));
  const eceRaw = C.eceOf(raw);
  // noise floor using RAW confidences (paper says "same confidences")
  const rng = C.mulberry32(7); const fl = [];
  for (let s=0;s<2000;s++){ fl.push(C.eceOf(raw.map(p=>({conf:p.conf, hit: rng()<p.conf?1:0})))); }
  fl.sort((a,b)=>a-b);
  const floorRawMean = fl.reduce((a,b)=>a+b,0)/fl.length;
  // isotonic out-of-fold, controls excluded
  const opt = { fitFilter: id => !D.isCanonical(id), evalFilter: id => !D.isCanonical(id) };
  const iso = C.nestedCalibrate(D, 'baseline_confidence', 'isotonic', opt).after;
  const eceIso = C.eceOf(iso);
  // share in top bin
  const top = raw.filter(p => p.conf >= 0.9); const topAcc = top.reduce((a,p)=>a+p.hit,0)/top.length;
  const tie100 = rep.filter(r=>r.actual.confidence===100).length/rep.length;
  // OOD queries in calibration population: their hit values and confidence range
  const ood = ids.filter(id => D.isOOD(id)).map(id => ({conf: rawOf.get(id), hit: hitOf.get(id)}));
  // Bootstrap with calibrator REFIT: resample non-control ids with replacement, keep fold labels of the resampled items, refit nested isotonic.
  const isotonic = require('C:/Users/manoj/OneDrive/Desktop/MAN-CLI/termassist/research/experiments/isotonic.js');
  const rb = C.mulberry32(42); const red = [];
  for (let b=0;b<2000;b++){
    const samp = ids.map(()=> ids[Math.floor(rb()*ids.length)]);
    const before=[], after=[];
    for (let tf=0; tf<D.folds.k; tf++){
      const test = samp.filter(id=>D.folds.assignment[id]===tf), dev = samp.filter(id=>D.folds.assignment[id]!==tf);
      const blocks = isotonic.fit(dev.map(id=>({x:rawOf.get(id), y:hitOf.get(id)})));
      test.forEach(id=>{before.push({conf:rawOf.get(id),hit:hitOf.get(id)}); after.push({conf:isotonic.predict(blocks,rawOf.get(id)),hit:hitOf.get(id)});});
    }
    const e0=C.eceOf(before); if(e0>0) red.push(1-C.eceOf(after)/e0);
  }
  red.sort((a,b)=>a-b);
  out[v] = { n_all: rep.length, statuses: st, accuracy_all: `${acc}/${rep.length}`, wrong: wrong.length, wrong_canonical: wrongCanon, mean_conf_wrong: +meanWrong.toFixed(2), wrong_at_100: `${at100}/${wrong.length}`, share_conf100_all: +tie100.toFixed(3),
    n_noncontrol: ids.length, ece_raw_noncontrol: +eceRaw.toFixed(4), ece_iso_noncontrol: +eceIso.toFixed(4), rel_reduction: +(1-eceIso/eceRaw).toFixed(4),
    noise_floor_with_raw_confidences_mean: +floorRawMean.toFixed(4), noise_floor_raw_p95: +C.percentile(fl,0.95).toFixed(4),
    top_bin_share: +(top.length/ids.length).toFixed(3), top_bin_acc: +topAcc.toFixed(3), top_bin_mean_conf: +(top.reduce((a,p)=>a+p.conf,0)/top.length).toFixed(3),
    ood_n: ood.length, ood_hits: ood.reduce((a,p)=>a+p.hit,0), ood_conf_max: Math.max(...ood.map(p=>p.conf)), ood_conf_zero: ood.filter(p=>p.conf===0).length,
    refit_bootstrap_reduction_ci95: [+C.percentile(red,0.025).toFixed(4), +C.percentile(red,0.975).toFixed(4)], refit_valid: red.length };
}
require('fs').writeFileSync('C:/Users/manoj/AppData/Local/Temp/claude/s/599814495774/scratchpad/panel/meth_work/recompute_out.json', JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
