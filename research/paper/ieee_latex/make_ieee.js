// Builds the IEEE-format sources from the audited ACL sources, mechanically, so that the two versions
// cannot drift apart: no sentence, number or table cell is retyped.
//
//   node research/paper/ieee_latex/make_ieee.js
//
// Reads  ../acl_latex/content.tex, ../acl_latex/main.tex (acknowledgement text), ../acl_latex/references.bib
// Writes content.tex, references_ieee.bib, refs_order.tex  (generated, do not edit). ack.tex is hand-written.
//
// Changes made, and nothing else:
//   - \citep / \citealp -> \cite (IEEE numbered citations);
//   - the reference list is ordered newest first (the mentor's request): refs_order.tex issues one \nocite
//     in that order before the text, and IEEEtran.bst (an unsorted style) keeps it. Ties within a year
//     are ordered by BibTeX key;
//   - Limitations and Ethical Considerations become numbered sections;
//   - the appendices move in front of the acknowledgment and the references (IEEE order of parts);
//   - index terms are added after the abstract;
//   - arXiv identifiers are copied into a note field, because IEEEtran.bst does not print eprint.
const fs = require('fs'), path = require('path');
const HERE = __dirname, ACL = path.join(HERE, '..', 'acl_latex');
const rd = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
let tex = rd(path.join(ACL, 'content.tex'));
const must = (cond, msg) => { if (!cond) { console.error('ABORT: ' + msg); process.exit(1); } };

// 1. citations
const nCite = (tex.match(/\\cite(p|alp)\{/g) || []).length;
tex = tex.replace(/\\cite(?:p|alp)\{/g, '\\cite{');
must(!/\\cite[a-z]+\{/.test(tex), 'an unhandled citation command remains');

// 2. numbered sections for the two ACL back-matter sections
for (const s of ['Limitations', 'Ethical Considerations']) { must(tex.includes(`\\section*{${s}}`), `section ${s} not found`); tex = tex.replace(`\\section*{${s}}`, `\\section{${s}}`); }

// 3. index terms after the abstract (alphabetical, as the IEEE style manual asks)
must(tex.includes('\\end{abstract}'), 'abstract end not found');
tex = tex.replace('\\end{abstract}', '\\end{abstract}\n\n\\begin{IEEEkeywords}\ncalibration, command-line interfaces, information retrieval, out-of-scope detection, selective prediction\n\\end{IEEEkeywords}');

// 3-ieee. IEEE-only wording (2026-12-21). The IEEE conference template forbids math and symbols in the
//     abstract and asks for abbreviations to be avoided there, so the abstract replaces "$\kappa=0.98$", the
//     version codes "v0.1"/"v0.2" and "AI-assigned" with words; every number is unchanged. This build shows the
//     author, so the "withheld from the review version for anonymity" sentence is reworded.
const absOld = tex.slice(tex.indexOf('\\begin{abstract}'), tex.indexOf('\\end{abstract}'));
must(absOld.includes('$\\kappa=0.98$') && absOld.includes('average 86\\% confidence (v0.1)'), 'ACL abstract changed: update the IEEE abstract by hand');
const absIEEE = `\\begin{abstract}
Natural-language shell assistants are usually built by generation. We audit a published closed-set
alternative: a BM25 retriever over a fixed Windows command list that shows users a confidence and runs its
choice on Enter. Its confidence is no better than a constant forecaster, and wrong answers average 86\\%
confidence on the first benchmark version. Under cross-validation on two benchmark versions (the second adds 59
out-of-scope and ambiguous queries), excluding 25 verbatim-copy controls, isotonic recalibration cuts the
shipped confidence's calibration error by 79\\% and 78\\% (58\\% on a corrected second version), outside our
test family. On the second version, a cross-validated threshold on the shipped score rejects 46 of 50
out-of-scope requests but also 20 of 134 in-scope ones; the fixed rule rejects 17 and none, a hybrid detector
34 and 11. Most out-of-scope requests are everyday ones (labels assigned by an AI model), and the 35 added were
screened for low scores. On 4,500 unscreened external requests (pre-specified check), the threshold still
beats the detector (86\\% vs.\\ 78\\%) but, at equal cost, loses (65\\% vs.\\ 77\\%). The hybrid's confidence
ranks its own errors better, but its accuracy gain is fragile; both systems sometimes return destructive
commands for benign requests. Two annotators' labels agree almost perfectly (Cohen's kappa 0.98); other
analyses are exploratory.
`;
tex = tex.replace(absOld, absIEEE);
const anonOld = 'will be released with the camera-ready version; they are withheld from the review version for\nanonymity.';
must(tex.includes(anonOld), 'anonymity sentence not found');
tex = tex.replace(anonOld, 'will be released with the published version.');

// 3a. IEEE headings and cross-references. ACL run-in \paragraph headings become lettered subsections
//     ("A. Corpus"), except the single one in the Introduction, which stays a run-in italic lead-in
//     (IEEE avoids a lone subsection). "\S\ref" becomes "Section~\ref".
must(tex.includes('\\paragraph{Contributions.}'), 'Contributions paragraph not found');
tex = tex.replace('\\paragraph{Contributions.}', '\\textit{Contributions:}');
const nPar = (tex.match(/\\paragraph\{/g) || []).length;
tex = tex.replace(/\\paragraph\{([^{}]*?)\.?\}/g, '\\subsection{$1}');
must(!tex.includes('\\paragraph{'), 'a paragraph heading was not converted');
tex = tex.replace(/\\S\\ref\{/g, 'Section~\\ref{');
must(!tex.includes('\\S\\ref'), 'a section-sign reference remains');

// 3b. the generated sensitivity table stays where its own script writes it
must(tex.includes('\\input{table_sensitivity}'), 'sensitivity table input not found');
tex = tex.replace('\\input{table_sensitivity}', '\\input{../acl_latex/table_sensitivity}');

// 3c. IEEE puts table titles ABOVE tables (figure captions stay below). The ACL source sets them below, so
//     in every table environment whose \caption follows the tabular, move the \caption{...} (balanced braces)
//     and its \label to the top of the float, after \centering / \small.
const grab = (s, i) => { let d = 0, j = s.indexOf('{', i); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j + 1; } return -1; };
let nMoved = 0;
tex = tex.replace(/\\begin\{(table\*?)\}(\[[^\]]*\])?([\s\S]*?)\\end\{\1\}/g, (whole, env, pos, inner) => {
  const ic = inner.indexOf('\\caption{'), it = inner.indexOf('\\begin{tabular}');
  if (ic < 0 || it < 0 || ic < it) return whole;
  const ce = grab(inner, ic); must(ce > 0, 'unbalanced caption in a table');
  let take = inner.slice(ic, ce), rest = inner.slice(0, ic) + inner.slice(ce);
  const lm = /\s*\\label\{[^}]*\}/.exec(rest.slice(ic));
  if (lm && lm.index === 0) { take += '\n  ' + lm[0].trim(); rest = rest.slice(0, ic) + rest.slice(ic + lm[0].length); }
  const anchor = /^\s*\\centering\s*\n(\s*\\(small|footnotesize)\s*\n)?/.exec(rest);
  must(anchor, 'table without \\centering at its top');
  nMoved++;
  return `\\begin{${env}}${pos || ''}${anchor[0]}  ${take}\n${rest.slice(anchor[0].length)}\\end{${env}}`;
});
must(nMoved >= 8, `only ${nMoved} table captions moved`);

// 4. order of parts: body, appendices, acknowledgment, references
const iAck = tex.indexOf('\\aiacknowledgements'), iBib = tex.indexOf('\\bibliography{references}'), iApp = tex.indexOf('\\appendix');
must(iAck > 0 && iBib > iAck && iApp > iBib, 'acknowledgement / bibliography / appendix markers not in the expected order');
const ackStart = tex.lastIndexOf('% Acknowledgements', iAck);
const body = tex.slice(0, ackStart > 0 ? ackStart : iAck);
const appendix = tex.slice(iApp).replace('\\appendix', '\\appendices');
const out = `% GENERATED by make_ieee.js from ../acl_latex/content.tex. Do not edit; edit the ACL source and regenerate.\n${body}\n${appendix}\n\n\\input{ack}\n\n\\bibliographystyle{IEEEtran}\n\\bibliography{references_ieee}\n`;
fs.writeFileSync(path.join(HERE, 'content.tex'), out);

// 5. acknowledgment: ack.tex is written by hand for the IEEE version (compact AI disclosure, approved by the
//    author on 2026-10-12) and is NOT generated. It must stay consistent with ../AI_DISCLOSURE_LEDGER.md.
must(fs.existsSync(path.join(HERE, 'ack.tex')), 'ack.tex is missing');

// 6. bibliography: arXiv ids into a note; newest-first order of the cited keys
const bib = rd(path.join(ACL, 'references.bib'));
const cited = [...new Set([...out.matchAll(/\\cite\{([^}]*)\}/g)].flatMap(x => x[1].split(',').map(s => s.trim())))];
const entries = [...bib.matchAll(/^@(\w+)\{([^,]+),([\s\S]*?)\n\}/gm)].map(x => ({ type: x[1], key: x[2].trim(), body: x[3], start: x.index, len: x[0].length }));
const field = (e, f) => (new RegExp(`\\b${f}\\s*=\\s*\\{((?:[^{}]|\\{[^{}]*\\})*)\\}`, 'i').exec(e.body) || [])[1];
let bibOut = bib;
for (const e of entries.slice().reverse()) {
  const ep = field(e, 'eprint');
  if (ep && !field(e, 'note')) { const whole = bib.slice(e.start, e.start + e.len); bibOut = bibOut.slice(0, e.start) + whole.replace(/\n\}$/, `,\n    note = {arXiv:${ep}}\n}`) + bibOut.slice(e.start + e.len); }
}
// IEEE Reference Guide: with seven or more authors, list the first author followed by "et al.".
// IEEEtran.bst reads this control entry through \bstctlcite in main.tex.
bibOut += `\n% IEEEtran.bst control: 7+ authors -> first author et al. (IEEE Reference Guide).\n@IEEEtranBSTCTL{IEEEexample:BSTcontrol,\n    CTLuse_forced_etal       = {yes},\n    CTLmax_names_forced_etal = {6},\n    CTLnames_show_etal       = {1},\n    CTLdash_repeated_names   = {no}\n}\n`;
fs.writeFileSync(path.join(HERE, 'references_ieee.bib'), '% GENERATED by make_ieee.js from ../acl_latex/references.bib (arXiv ids copied into note). Do not edit.\n' + bibOut);
const byKey = new Map(entries.map(e => [e.key, e]));
for (const k of cited) must(byKey.has(k), `cited key ${k} is not in references.bib`);
const order = cited.map(k => ({ k, y: +field(byKey.get(k), 'year') })).sort((a, b) => b.y - a.y || a.k.localeCompare(b.k));
must(order.every(o => o.y > 1900), 'a cited entry has no year');
fs.writeFileSync(path.join(HERE, 'refs_order.tex'), '% GENERATED by make_ieee.js: cited references, newest first (ties by key).\n\\nocite{' + order.map(o => o.k).join(',') + '}\n');
console.log(`content.tex: ${nCite} citation commands converted; ${cited.length} cited references ordered ${order[0].y} -> ${order[order.length - 1].y}; ${entries.filter(e => field(e, 'eprint')).length} arXiv notes`);
