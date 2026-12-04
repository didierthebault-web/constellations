"""Extraction locale traçable, sans redistribuer le PDF ni le texte intégral."""
import sys, json, hashlib, re
from pathlib import Path
import pymupdf as fitz

ROOT = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]) if len(sys.argv)>1 else Path(r'C:\Users\didie\Desktop\CultureRecherche-149.pdf')
out=ROOT/'private/extraction'; out.mkdir(parents=True,exist_ok=True)
doc=fitz.open(source)
pages=[]
for i,p in enumerate(doc):
    blocks=p.get_text('dict')['blocks']
    lines=[]
    for b in blocks:
        if 'lines' not in b: continue
        for line in b['lines']:
            s=''.join(x['text'] for x in line['spans'])
            lines.append({'text':s,'bbox':list(line['bbox']),'size':max(x['size'] for x in line['spans'])})
    pages.append({'pdf':i+1,'printed':i-1 if 2<=i<=151 else None,'text':p.get_text(),'blocks':p.get_text('blocks'),'lines':lines})
    (out/f'page-{i+1:03}.txt').write_text(p.get_text(),encoding='utf-8')
(out/'pages.json').write_text(json.dumps(pages,ensure_ascii=False),encoding='utf-8')
metadata={'pages':len(doc),'sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'metadata':doc.metadata,'page_labels':doc.get_page_labels()}
(out/'metadata.json').write_text(json.dumps(metadata,ensure_ascii=False,indent=2),encoding='utf-8')
doc[0].get_pixmap(matrix=fitz.Matrix(1,1)).save(str(out/'couverture.png'))
for n in [3,4,5,6,10,46,106,151,152,153,154,155,156]:
    doc[n-1].get_pixmap(matrix=fitz.Matrix(1,1)).save(str(out/f'page-{n:03}.png'))
print(json.dumps(metadata,ensure_ascii=False))
