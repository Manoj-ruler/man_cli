#!/usr/bin/env bash
# Regenerates the IEEE sources from the ACL sources and builds main.pdf. Run from this directory
# (Git bash on Windows). No page limit is enforced yet: the venue is not named.
set -e
node make_ieee.js
pdflatex -interaction=nonstopmode -halt-on-error main.tex
bibtex main
pdflatex -interaction=nonstopmode -halt-on-error main.tex
pdflatex -interaction=nonstopmode -halt-on-error main.tex
pg=$(grep -o 'newlabel{endofbody}{{[^}]*}{[0-9]*}' main.aux | grep -o '{[0-9]*}$' | tr -d '{}')
echo "main: conclusion ends on page $pg"
echo "Built main.pdf"
