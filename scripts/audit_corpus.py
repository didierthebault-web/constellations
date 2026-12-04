"""Contrôles structurels reproductibles, distincts de la validation intellectuelle."""
import json, re, collections
from pathlib import Path
from editorial import BIB
ROOT=Path(__file__).resolve().parents[1]; D=ROOT/'public/data/CR149'
c=json.loads((D/'corpus.json').read_text(encoding='utf-8'))
pages=json.loads((ROOT/'private/extraction/pages.json').read_text(encoding='utf-8')) if (ROOT/'private/extraction/pages.json').exists() else None
nodes=c['graph']['nodes'];edges=c['graph']['edges']; issues=[]; checks=[]
def check(name,ok,details=''):
    checks.append({'name':name,'passed':bool(ok),'details':details})
    if not ok:issues.append({'severity':'error','check':name,'details':details})
ids=[n['id'] for n in nodes];eid=[e['id'] for e in edges];idset=set(ids)
check('Identifiants de nœuds uniques',len(ids)==len(idset))
check('Identifiants de relations uniques',len(eid)==len(set(eid)))
check('Intégrité référentielle',all(e['source'] in idset and e['target'] in idset for e in edges))
check('Sources et justifications des relations',all(e.get('justification') and e.get('documentSource',{}).get('url') and e['documentSource'].get('pdfStart') for e in edges))
connected={v for e in edges for v in [e['source'],e['target']]}
check('Absence de nœuds orphelins',all(x in connected for x in ids))
arts=c['articles'];counts=[sum(a['part']==p for a in arts) for p in range(1,5)]
check('Sommaire complet',len(arts)==36 and counts==[8,8,9,9],str(counts)+' ; éditorial et préface inclus séparément')
check('Conformité de la transcription éditoriale',all((a['printedStart'],a['printedEnd'],a['part'],a['title'],'|'.join(next(p['label'] for p in c['authors'] if p['id']==i) for i in a['authors']))==b for a,b in zip(arts,BIB)))
check('Résumés de 80 à 150 mots',all(80<=len(a['summary'].split())<=150 for a in arts),str([(a['id'],len(a['summary'].split())) for a in arts if not 80<=len(a['summary'].split())<=150]))
check('Pagination valide',all(1<=a['printedStart']<=a['printedEnd']<=149 and a['pdfStart']==a['printedStart']+2 and a['pdfEnd']==a['printedEnd']+2 for a in arts))
check('Ancres PDF exactes',all(a['source']['url'].endswith('#page='+str(a['pdfStart'])) for a in arts))
check('Inventaire des 156 pages',len(c['pageInventory'])==156 and {p['pdfPage'] for p in c['pageInventory']}==set(range(1,157)))
check('Absence de page sans classification',all(p['type']!='hors sommaire à contrôler' for p in c['pageInventory']))
check('Aucun identifiant externe inventé',all(not n.get('externalIdentifiers') for n in nodes))
check('Aucune proposition validée automatiquement',all(e['status']!='validated' for e in edges))
if pages:
    from construction_corpus_helpers import norm
    absent=[]
    for a in c['authors']:
        text=norm(pages[a['source']['pdfStart']-1]['text'])
        if norm(a['label']) not in text:absent.append(a['label'])
    check('Tous les auteurs présents dans les pages signées',not absent,str(absent))
    mapping=[]
    unnumbered=[8,9,40,41,70,71,110,111]
    for p in pages[2:154]:
        footer=[l['text'].strip() for l in p['lines'] if l['bbox'][1]>780 and l['text'].strip().isdigit()]
        if str(p['pdf']-2) not in footer and p['pdf'] not in unnumbered:mapping.append(p['pdf'])
    check('Correspondance de chaque folio imprimé 1–152',not mapping,'Folios contrôlés ; huit pages d’ouverture sans chiffre imprimé, pagination déduite des folios adjacents : '+str(unnumbered)+'. Écarts inexpliqués : '+str(mapping))
affmissing=[a['label'] for a in c['authors'] if not a['affiliations']]
for name in affmissing:issues.append({'severity':'review','check':'Affiliation non renseignée','details':name+' : ne pas déduire une affiliation de la profession.'})
stats={'contributions':34,'editorialUnits':len(arts),'authors':len(c['authors']),'institutions':len(c['entities']['institution']),'concepts':len(c['entities']['concept']),'disciplines':len(c['entities']['discipline']),'projects':len(c['entities']['project']),'methods':len(c['entities']['method']),'nodes':len(nodes),'edges':len(edges),'attestedNodes':sum(n['status']=='attested' for n in nodes),'attestedRelations':sum(e['status']=='attested' for e in edges),'proposedNodes':sum(n['status']=='proposed' for n in nodes),'proposedRelations':sum(e['status']=='proposed' for e in edges),'humanValidated':0,'technicalErrors':sum(i['severity']=='error' for i in issues),'anomalies':len(issues)}
# Le total des contributions est calculé, non saisi comme résultat.
stats['contributions']=sum(a['part']>0 for a in arts)
audit={'date':'2026-12-04','stats':stats,'checks':checks,'anomalies':issues,'partCounts':counts,'limits':['Les contrôles automatiques vérifient la structure, les signatures et les folios ; ils ne constituent pas une validation intellectuelle humaine.','Les résumés sont produits par IA et doivent être relus.','Concepts, disciplines, méthodes et liens de projets sont proposés par repérage lexical. Les occurrences dans les notes et bibliographies peuvent produire des rapprochements à rejeter.','Les référentiels sont une première extraction : les variantes institutionnelles et les entités absentes du vocabulaire local doivent être revues.','Les bibliographies, notes et légendes sont extraites avec coordonnées dans le dossier privé. Les notices publiques en donnent les localisateurs, sans transcription intégrale.','Aucun alignement RAMEAU, BnF, VIAF ou ISNI n’est revendiqué.','La conformité RGAA exige un audit indépendant.','Les corrections sont locales à ce navigateur ; elles ne sont pas synchronisées.'],'coverage':{'extractedPdfPages':len(c['pageInventory']),'editorialUnits':len(arts),'humanReviewed':0,'fullTextPublic':False},'topConcepts':sorted([{'label':e['label'],'count':len(e['contributions'])} for e in c['entities']['concept']],key=lambda e:-e['count'])}
(D/'audit.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2),encoding='utf-8')
c['audit']=audit;(D/'corpus.json').write_text(json.dumps(c,ensure_ascii=False,indent=2),encoding='utf-8')
md='# Audit documentaire — numéro 149\n\nAudit technique du 4 décembre 2026. **Validation humaine non effectuée.**\n\n'
md+='\n'.join(f'- {k} : {v}' for k,v in stats.items())+'\n\n## Contrôles\n\n'
md+='\n'.join(f'- {"OK" if x["passed"] else "ÉCHEC"} — {x["name"]}. {x["details"]}' for x in checks)+'\n\n## Limites documentaires\n\n'
md+='\n'.join('- '+s for s in audit['limits'])+'\n\n## Points à revoir\n\n'
md+='\n'.join('- '+x['check']+' : '+x['details'] for x in issues) if issues else 'Aucune anomalie technique détectée.\n'
(ROOT/'docs/rapport-audit.md').write_text(md,encoding='utf-8')
(ROOT/'public/data/CR149/rapport-audit.txt').write_text(md,encoding='utf-8')
print(json.dumps(audit,ensure_ascii=False,indent=2))
if stats['technicalErrors']:raise SystemExit(1)
