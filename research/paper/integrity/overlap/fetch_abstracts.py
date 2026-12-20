# Fetch abstracts of every cited reference (by DOI / arXiv id / title) for overlap comparison.
# ShellFusion has no arXiv version and Semantic Scholar returns no abstract for it; its abstract was taken from
# page 1 of the authors' PDF (nengz.github.io/papers/ICSE2022.pdf) and added to abstracts.json by hand.
# abstracts.json (third-party text) is not committed; rerun this script to regenerate it.
import json, re, sys, time, urllib.request, urllib.parse
bib = open(sys.argv[1], encoding='utf-8').read(); tex = open(sys.argv[2], encoding='utf-8').read()
cited = {k.strip() for m in re.finditer(r'\\cite[a-z]*\{([^}]*)\}', tex) for k in m.group(1).split(',')}
ARX = {'lin-etal-2018-nl2bash':'1802.08979','agarwal2021nlc2cmd':'2103.02523','wang2020minilm':'2002.10957','guo2017calibration':'1706.04599','geifman2017selective':'1705.08500','geifman2019aurc':'1805.08206','traub2024overcoming':'2407.01032','hendrycks2017baseline':'1610.02136','zhou2023docprompting':'2207.05987','somov2025texttosql':'2501.09527','spiess2025calibration':'2402.02047','westenfelder2025nl2sh':'2502.06858','zhang-etal-2022-pre-trained':'2106.04564','stengel-eskin2023calibrated':'2211.07443','kamath-etal-2020-selective':'2006.09462','larson-etal-2019-evaluation':'1909.02027','dong-etal-2018-confidence':'1805.04604','card2020littlepower':'2010.06595','reimers-gurevych-2019-sentence':'1908.10084','roelofs2022mitigating':'2012.08668','agarwal2020clai':'2002.00762'}
ents = {}
for m in re.finditer(r'@(\w+)\{([^,]+),([\s\S]*?)\n\}', bib):
    f = {x.group(1).lower(): x.group(2) for x in re.finditer(r'(\w+)\s*=\s*\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}', m.group(3))}
    ents[m.group(2).strip()] = f
def get(url, text=False):
    for i in range(3):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'overlap-check/1.0'}), timeout=30)
            d = r.read().decode('utf-8', 'replace'); return d if text else json.loads(d)
        except Exception as e: time.sleep(3 * (i + 1))
    return None
out = {}
for k in sorted(cited):
    e = ents.get(k, {}); ab = None; src = None
    ax = e.get('eprint') or ARX.get(k)
    if ax:
        x = get('http://export.arxiv.org/api/query?id_list=' + ax, True)
        if x and '<entry>' in x:
            s = re.search(r'<summary>([\s\S]*?)</summary>', x.split('<entry>')[1])
            if s: ab, src = re.sub(r'\s+', ' ', s.group(1)).strip(), 'arxiv:' + ax
        time.sleep(3)
    if not ab:
        q = ('DOI:' + e['doi']) if e.get('doi') else None
        url = ('https://api.semanticscholar.org/graph/v1/paper/' + urllib.parse.quote(q, safe=':/') + '?fields=title,abstract') if q else ('https://api.semanticscholar.org/graph/v1/paper/search/match?query=' + urllib.parse.quote(re.sub(r'[{}\\]', '', e.get('title', ''))) + '&fields=title,abstract')
        j = get(url); time.sleep(3)
        if j:
            d = j['data'][0] if 'data' in j and j['data'] else j
            ab, src = d.get('abstract'), 's2'
    out[k] = {'title': re.sub(r'[{}\\]', '', e.get('title', '')), 'abstract': ab, 'source': src}
    print(k, src, len(ab or ''), flush=True)
json.dump(out, open('abstracts.json', 'w', encoding='utf-8'), indent=1)
