# Word n-gram overlap between the manuscript text and every fetched source abstract.
import json, re, sys
tex = open(sys.argv[1], encoding='utf-8').read()
tex = re.sub(r'(?m)(?<!\\)%.*$', '', tex)                                  # comments
tex = re.sub(r'\\begin\{(table\*?|figure\*?)\}[\s\S]*?\\end\{\1\}', ' ', tex)  # floats
tex = re.sub(r'\\cite[a-z]*\{[^}]*\}|\\ref\{[^}]*\}|\\label\{[^}]*\}', ' ', tex)
tex = re.sub(r'\\[a-zA-Z]+\*?(\[[^\]]*\])?', ' ', tex); tex = re.sub(r'[{}$\\~]', ' ', tex)
words = lambda s: re.findall(r"[a-z0-9]+(?:'[a-z]+)?", s.lower())
P = words(tex); print('manuscript words (prose, no tables/figures/comments):', len(P))
abs_ = json.load(open('abstracts.json', encoding='utf-8'))
def grams(w, n): return {tuple(w[i:i+n]) for i in range(len(w)-n+1)}
def longest(a, b):  # longest common contiguous word run
    best, pos = 0, None; prev = [0]*(len(b)+1)
    for i in range(1, len(a)+1):
        cur = [0]*(len(b)+1)
        for j in range(1, len(b)+1):
            if a[i-1] == b[j-1]:
                cur[j] = prev[j-1] + 1
                if cur[j] > best: best, pos = cur[j], i
        prev = cur
    return best, ' '.join(a[pos-best:pos]) if pos else ''
rows = []
for k, v in abs_.items():
    if not v['abstract']: continue
    A = words(v['abstract']); g6 = grams(A, 6); g8 = grams(A, 8)
    s6 = len(g6 & grams(P, 6)); s8 = len(g8 & grams(P, 8)); L, run = longest(A, P)
    rows.append((L, k, len(A), s6, s8, run))
rows.sort(reverse=True)
print('%-30s %6s %6s %6s %5s  %s' % ('source', 'words', '6gram', '8gram', 'LCS', 'longest shared run'))
for L, k, n, s6, s8, run in rows: print('%-30s %6d %6d %6d %5d  %s' % (k, n, s6, s8, L, run))
print('no abstract available:', ', '.join(k for k, v in abs_.items() if not v['abstract']))
