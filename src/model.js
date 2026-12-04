export const TYPES={contribution:'Contributions',author:'Auteurs',institution:'Institutions',discipline:'Disciplines',concept:'Concepts',project:'Projets',method:'Méthodes'};
export const SYMBOLS={issue:'◉',part:'●',contribution:'●',author:'▢',institution:'□',discipline:'⬡',concept:'▰',project:'◇',method:'△'};
export const STATUSES={attested:'Attesté dans la publication',proposed:'Proposition d’indexation',semantic:'Rapprochement sémantique à vérifier',validated:'Validé humainement',rejected:'Rejeté'};
export const FIELDS={author:'authors',institution:'institutions',discipline:'disciplines',concept:'concepts',project:'projects',method:'methods'};
export const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase().replace(/[-‑–]/g,' ').replace(/\s+/g,' ').trim();
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function safeUrl(s){try{let u=new URL(s);return u.protocol==='https:'?u.href:'#'}catch{return '#'}}
export function validateCorpus(c){
 if(!c||c.schemaVersion!=='1.0'||!Array.isArray(c.articles)||!Array.isArray(c.authors)||!c.entities||!c.graph||!Array.isArray(c.graph.nodes)||!Array.isArray(c.graph.edges))throw Error('Corpus JSON incompatible : schéma 1.0 attendu.');
 if(c.graph.nodes.length>20000||c.graph.edges.length>100000)throw Error('Corpus trop volumineux pour cette version.');
 const ids=new Set();for(const n of c.graph.nodes){if(typeof n.id!=='string'||typeof n.label!=='string'||!['issue','part',...Object.keys(TYPES)].includes(n.type)||ids.has(n.id)||!STATUSES[n.status]||(n.color&&!/^#[a-fA-F0-9]{6}$/.test(n.color)))throw Error('Nœud invalide ou identifiant dupliqué.');ids.add(n.id)}
 const ei=new Set();for(const e of c.graph.edges){if(!ids.has(e.source)||!ids.has(e.target)||!e.id||ei.has(e.id)||!STATUSES[e.status]||typeof e.justification!=='string'||!e.documentSource?.url)throw Error('Relation invalide, dupliquée ou sans source.');ei.add(e.id)}
 for(const a of c.articles){if(!ids.has(a.id)||typeof a.title!=='string'||typeof a.summary!=='string'||!Number.isInteger(a.pdfStart)||a.pdfStart<1||a.pdfEnd<a.pdfStart||a.pdfEnd>c.numero.pdfPages||!Array.isArray(a.authors)||!a.authors.every(id=>ids.has(id)))throw Error('Notice ou pagination invalide.');for(const f of Object.values(FIELDS))if(!Array.isArray(a[f])||!a[f].every(id=>ids.has(id)))throw Error('Référentiel de notice invalide.')}
 if(!Array.isArray(c.parts)||!Array.isArray(c.validationLog)||!c.numero?.pdf)throw Error('Métadonnées du corpus incomplètes.');
 for(const [kind]of Object.entries(FIELDS)){const list=kind==='author'?c.authors:c.entities[kind];if(!Array.isArray(list)||list.some(n=>!ids.has(n.id)||n.type!==kind))throw Error('Référentiel invalide : '+kind)}
 const canonical=[...c.articles,...c.authors,...c.parts,...Object.values(c.entities).flat()];if(new Set(canonical.map(n=>n.id)).size!==canonical.length||canonical.some(n=>!STATUSES[n.status]||typeof n.label!=='string'||!ids.has(n.id)))throw Error('Les référentiels contiennent des doublons ou des données incompatibles.');
 return true;
}
export function synchronize(c){
 const canonical=new Map([...c.articles,...c.authors,...c.parts,...Object.values(c.entities).flat()].map(n=>[n.id,n]));c.graph.nodes=c.graph.nodes.map(n=>canonical.get(n.id)||n);return c;
}
export function stats(c){const n=c.graph.nodes.filter(n=>n.status!=='rejected'),e=c.graph.edges.filter(e=>e.status!=='rejected');return {contributions:c.articles.filter(a=>a.part>0&&a.status!=='rejected').length,editorialUnits:c.articles.filter(a=>a.status!=='rejected').length,authors:n.filter(n=>n.type==='author').length,institutions:n.filter(n=>n.type==='institution').length,concepts:n.filter(n=>n.type==='concept').length,disciplines:n.filter(n=>n.type==='discipline').length,projects:n.filter(n=>n.type==='project').length,methods:n.filter(n=>n.type==='method').length,nodes:n.length,edges:e.length,attestedRelations:e.filter(e=>e.status==='attested').length,proposedRelations:e.filter(e=>e.status==='proposed').length,validatedRelations:e.filter(e=>e.status==='validated').length,rejectedRelations:c.graph.edges.filter(e=>e.status==='rejected').length}}
export function indexCorpus(c){const map=new Map(c.graph.nodes.map(n=>[n.id,n]));const edgeBySource=new Map();for(const e of c.graph.edges){if(e.status==='rejected')continue;for(const id of [e.source,e.target]){if(!edgeBySource.has(id))edgeBySource.set(id,[]);edgeBySource.get(id).push(e)}}return {map,edgeBySource}}
export function articleText(a,map){return norm([a.title,a.summary,...Object.values(FIELDS).flatMap(f=>(a[f]||[]).flatMap(id=>{const n=map.get(id);return n?[n.label,...(n.variants||[])]:[]})),...(a.affiliations||[]).map(x=>x.literal)].join(' '))}
export function matches(a,q,map){const text=articleText(a,map);return norm(q).split(' ').filter(Boolean).every(w=>text.includes(w))}
export function reference(a,map){return a.authors.map(id=>map.get(id)?.label||'').join(', ')+'. « '+a.title+' ». Culture et Recherche, n° 149, automne-hiver 2025, p. '+a.printedStart+(a.printedEnd!==a.printedStart?'–'+a.printedEnd:'')+'. '+a.source.url}
