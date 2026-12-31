const fs=require('fs'),path=require('path');
const root='/home/user/cap-bourses.com';const p=root+'/index.html';let s=fs.readFileSync(p,'utf8');
const i=s.indexOf('const B=[');const j=s.indexOf('\n];',i)+3;
const B=eval(s.slice(i+'const B='.length,j-1));
const SL=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\(.*?\)/g,' ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').split('-').slice(0,6).join('-');
const MN=["","janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const E=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const U='https://capbourses.com';
const REG={"Europe":["europe","Bourses pour étudier en Europe"],"États-Unis":["etats-unis","Bourses pour étudier aux États-Unis"],"Canada":["canada","Bourses pour étudier au Canada"],"Côte d'Ivoire":["cote-divoire","Bourses pour les Ivoiriens qui veulent étudier à l'étranger"]};
const COV={complet:"Financement complet",partiel:"Financement partiel",variable:"Financement variable"};
const css=`*{box-sizing:border-box}body{margin:0;font:17px/1.6 "Source Sans 3",system-ui,sans-serif;color:#0d1433;background:#fff}a{color:#1f3fd1;font-weight:700}
header{background:#1f3fd1;color:#fff;padding:18px 20px}header a{color:#fff;text-decoration:none;font:800 22px Outfit,sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 20px 60px}nav.bc{font-size:15px;color:#4a5275}nav.bc a{font-weight:600}
h1{font:800 clamp(30px,5vw,44px)/1.1 Outfit,sans-serif;margin:14px 0}h2{font:800 26px/1.2 Outfit,sans-serif;margin:34px 0 10px}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 18px}.tags span{background:#e6eeff;border-radius:999px;padding:4px 14px;font-weight:700;font-size:15px}
dl{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;margin:0}@media(min-width:640px){dl{grid-template-columns:190px minmax(0,1fr);gap:12px 20px}}dt{font-weight:800}dd{margin:0 0 10px}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;background:#ff5a3c;color:#fff;text-decoration:none;margin:6px 8px 6px 0}.btn.b{background:#1f3fd1}
.warn{background:#fff4f1;border-left:5px solid #ff5a3c;padding:14px 18px;border-radius:10px;margin-top:28px;font-size:16px}
ol.steps{padding-left:22px}ol.steps li{margin:10px 0;line-height:1.5}ul.l{padding-left:20px}ul.l li{margin:6px 0}footer{background:#0d1433;color:#dce3ff;padding:24px 20px;text-align:center;font-size:15px}footer a{color:#fff}`;
const head=(t,d,u,ld)=>`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${E(t)}</title><meta name="description" content="${E(d)}"><link rel="canonical" href="${u}"><meta name="robots" content="index, follow">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#1f3fd1">
<meta property="og:type" content="article"><meta property="og:site_name" content="Cap Bourses"><meta property="og:locale" content="fr_FR"><meta property="og:url" content="${u}"><meta property="og:title" content="${E(t)}"><meta property="og:description" content="${E(d)}"><meta property="og:image" content="${U}/og-image.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@800&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld)}</script><style>${css}</style></head><body>
<header><a href="/">Cap Bourses</a></header><main>`;
const foot=`<div class="warn"><strong>Attention aux arnaques.</strong> Aucune bourse officielle ne demande de payer des « frais de dossier » à un particulier. Passez toujours par le site officiel.</div></main>
<footer>Cap Bourses, guide gratuit et indépendant. Informations vérifiées sur les sites officiels le 22 décembre 2026 ; seuls ces sites font foi. <a href="/">Retour au guide</a></footer><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "de0fc11d0d654c2fa9e36d2552c17ac3"}'></script></body></html>`;
const crumbs=(items)=>({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items.map(([n,u],k)=>({"@type":"ListItem","position":k+1,"name":n,"item":u}))});
const urls=[];const seen={};
for(const b of B){let sl=SL(b.n);if(seen[sl])sl+='-'+(++seen[sl]);seen[sl]=seen[sl]||1;b.slug=sl;}
for(const b of B){
 const [rs,rt]=REG[b.r];const u=`${U}/bourses/${b.slug}/`;
 const t=`${b.n} : conditions, montant et date limite | Cap Bourses`;
 const d=`${b.n} (${b.c}) : ${b.l.join(', ')}. ${b.m}. Qui peut candidater, quand déposer et lien vers le site officiel.`.slice(0,300);
 const same=B.filter(x=>x.r===b.r&&x!==b).slice(0,6);
 const html=head(t,d,u,[crumbs([["Accueil",U+"/"],[rt,`${U}/${rs}/`],[b.n,u]]),{"@context":"https://schema.org","@type":"WebPage","name":b.n,"url":u,"inLanguage":"fr","description":d,"dateModified":"2026-12-28"}])+
 `<nav class="bc"><a href="/">Accueil</a> › <a href="/${rs}/">${E(rt)}</a></nav>
<h1>${E(b.n)}</h1><div class="tags"><span>${E(b.c)}</span>${b.l.map(x=>`<span>${E(x)}</span>`).join('')}<span>${COV[b.cov]||''}</span>${b.e?`<span>Clôture habituelle : ${MN[b.e]}</span>`:''}</div>
<p>${E(b.x)}</p>
<h2>L'essentiel</h2><dl><dt>Ce que couvre la bourse</dt><dd>${E(b.m)}</dd><dt>Qui peut candidater</dt><dd>${E(b.w)}</dd><dt>Quand déposer</dt><dd>${E(b.d)}</dd><dt>Niveaux</dt><dd>${E(b.l.join(', '))}</dd><dt>Destination</dt><dd>${E(b.c)}</dd></dl>
<h2>Comment ça se passe</h2><ol class="steps"><li><strong>Vérifiez que vous êtes éligible.</strong> Comparez la rubrique « Qui peut candidater » avec votre nationalité, votre niveau et votre âge.</li><li><strong>Attendez l'ouverture de la session.</strong> Les dates changent chaque année : seul le site officiel les confirme.</li><li><strong>Créez votre compte candidat sur le site officiel</strong> (il n'y a aucune inscription sur Cap Bourses) et remplissez le formulaire.</li><li><strong>Joignez les pièces demandées</strong> : diplômes, relevés de notes, passeport, lettre de motivation, recommandations, admission ou préinscription si elle est exigée. Aidez-vous de la liste <a href="/#dossier">Mon dossier</a>.</li><li><strong>Déposez avant la date limite</strong>, puis suivez votre demande dans votre espace candidat. Si vous êtes retenu, préparez le visa.</li></ol>
<p class="warn">⚠️ Cap Bourses ne reçoit aucun dossier et ne demande jamais d'argent. Ne payez jamais un intermédiaire pour obtenir une bourse.</p>
<h2>Candidater</h2><p>Lisez le règlement complet et vérifiez les dates de l'année en cours sur le site officiel avant de déposer votre dossier.</p>
<a class="btn" href="${E(b.u)}" rel="noopener">Site officiel de la bourse</a><a class="btn b" href="/#bourses">Voir toutes les bourses</a>
<h2>Autres bourses : ${E(rt.replace('Bourses pour ','').replace('Bourses ',''))}</h2><ul class="l">${same.map(x=>`<li><a href="/bourses/${x.slug}/">${E(x.n)}</a></li>`).join('')}</ul>
<p><a href="/${rs}/">Toutes les ${E(rt.toLowerCase())}</a></p>`+foot;
 fs.mkdirSync(`${root}/bourses/${b.slug}`,{recursive:true});fs.writeFileSync(`${root}/bourses/${b.slug}/index.html`,html);urls.push(u);
}
for(const [r,[rs,rt]] of Object.entries(REG)){
 const L=B.filter(x=>x.r===r);const u=`${U}/${rs}/`;
 const t=`${rt} : ${L.length} bourses vérifiées 2027 | Cap Bourses`;
 const d=`${rt} : ${L.length} bourses vérifiées sur les sites officiels (${L.slice(0,4).map(x=>x.n.replace(/\s*\(.*\)/,'')).join(', ')}…), avec conditions, montants et dates limites.`;
 const html=head(t,d,u,[crumbs([["Accueil",U+"/"],[rt,u]]),{"@context":"https://schema.org","@type":"ItemList","name":rt,"itemListElement":L.map((x,k)=>({"@type":"ListItem","position":k+1,"url":`${U}/bourses/${x.slug}/`,"name":x.n}))}])+
 `<nav class="bc"><a href="/">Accueil</a></nav><h1>${E(rt)}</h1><p>${L.length} bourses, vérifiées sur les sites officiels. Cliquez sur une bourse pour voir ses conditions, son montant et sa date limite.</p>
<ul class="l">${L.map(x=>`<li><a href="/bourses/${x.slug}/">${E(x.n)}</a> — ${E(x.c)} · ${E(x.l.join(', '))}</li>`).join('')}</ul>
<p><a class="btn b" href="/#bourses">Filtrer toutes les bourses</a></p><p>Autres destinations : ${Object.values(REG).filter(v=>v[0]!==rs).map(v=>`<a href="/${v[0]}/">${E(v[1].replace('Bourses pour ',''))}</a>`).join(' · ')}</p>`+foot;
 fs.mkdirSync(`${root}/${rs}`,{recursive:true});fs.writeFileSync(`${root}/${rs}/index.html`,html);urls.unshift(u);
}
urls.unshift(U+'/');
fs.writeFileSync(root+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${u}</loc><lastmod>2026-12-24</lastmod></url>`).join('\n')}\n</urlset>\n`);
// links from main page
const slugMap=Object.fromEntries(B.map(b=>[b.n,b.slug]));
if(!s.includes('const SLUG=')){
 s=s.replace('const CAL=[','const SLUG='+JSON.stringify(slugMap)+';\nconst CAL=[');
 s=s.replace('<a href="${ESC(b.u)}" target="_blank" rel="noopener">Site officiel</a></article>','<span class="lk"><a href="/bourses/${SLUG[b.n]}/">Voir la fiche</a> · <a href="${ESC(b.u)}" target="_blank" rel="noopener">Site officiel</a></span></article>');
 s=s.replace('.s a{margin-top:auto;','.s .lk{margin-top:auto;padding-top:6px}.s a{');
 const nav=Object.values(REG).map(v=>`<li><a href="/${v[0]}/">${v[1]}</a></li>`).join('');
 s=s.replace('<footer class="band"><div class="in">',`<footer class="band"><div class="in">\n  <div><b>Par destination</b><ul>${nav}</ul></div>`);
}
fs.writeFileSync(p,s);console.log(B.length,urls.length);
// page dates limites
{
const u=`${U}/dates-limites/`;const by=n=>B.find(b=>b.n.startsWith(n));
const rows=[
 ["31 décembre 2026","Bourses de coopération : Chine, Brésil, Algérie (pour les Ivoiriens)","Inscription sur le portail du ministère des Affaires étrangères ; Algérie : dépôt physique en plus",by("Bourses de coopération")],
 ["6 janvier 2027","Bourse d'excellence Eiffel (France)","Dépôt par l'établissement français : contactez son service international",by("Bourse d'excellence Eiffel")],
 ["Octobre à janvier","Erasmus Mundus (masters conjoints)","Chaque master a sa propre date",by("Erasmus Mundus")],
 ["Décembre ou janvier","Clarendon Fund (Oxford)","Candidater au cours d'Oxford avant sa date limite",by("Clarendon Fund")],
 ["1er février 2027 (14 h, heure de Paris)","Stipendium Hungaricum (Hongrie)","Date limite repoussée (annonce officielle du 22/12/2026). Réservé aux pays partenaires : la Côte d'Ivoire n'en fait pas partie en 2027-2028",by("Stipendium Hungaricum")],
 ["22 février 2027","Bourse de coopération : Maurice (pour les Ivoiriens)","Portail du ministère des Affaires étrangères",by("Bourses de coopération")],
 ["26 février 2027","Joint Japan/World Bank (JJ/WBGSP)","Fenêtre 1",by("Joint Japan")]];
const END={"31 décembre 2026": "2026-12-31", "6 janvier 2027": "2027-01-06", "1er février 2027 (14 h, heure de Paris)": "2027-02-01", "22 février 2027": "2027-02-22", "26 février 2027": "2027-02-26"};
const t="Bourses d'études : dates limites de janvier et février 2027 | Cap Bourses";
const d="Les prochaines dates limites des bourses d'études : Eiffel (6 janvier 2027), Stipendium Hungaricum (1er février 2027), bourses de coopération pour les Ivoiriens (31 décembre 2026), Erasmus Mundus, JJ/WBGSP…";
const html=head(t,d,u,[crumbs([["Accueil",U+"/"],["Dates limites",u]])])+`<nav class="bc"><a href="/">Accueil</a></nav><h1>Les prochaines dates limites</h1><p>Mis à jour le 31 décembre 2026, d'après les sites officiels. Préparez votre dossier au moins un mois avant.</p>
<dl id="dl">${rows.map(r=>`<dt data-fin="${END[r[0]]||""}">${E(r[0])}</dt><dd data-fin="${END[r[0]]||""}"><a href="/bourses/${r[3].slug}/">${E(r[1])}</a><br>${E(r[2])}</dd>`).join('')}</dl>
<script>{const j=new Date().toISOString().slice(0,10);document.querySelectorAll("#dl [data-fin]").forEach(e=>{if(e.dataset.fin&&e.dataset.fin<j)e.remove()})}</script>
<p><a class="btn b" href="/#calendrier">Voir le calendrier complet</a></p>`+foot;
fs.mkdirSync(root+'/dates-limites',{recursive:true});fs.writeFileSync(root+'/dates-limites/index.html',html);
let sm=fs.readFileSync(root+'/sitemap.xml','utf8');sm=sm.replace('</urlset>',`  <url><loc>${u}</loc><lastmod>2026-12-31</lastmod></url>\n</urlset>`);fs.writeFileSync(root+'/sitemap.xml',sm);
let s2=fs.readFileSync(p,'utf8');if(!s2.includes('/dates-limites/')){s2=s2.replace('<div><b>Par destination</b><ul>','<div><b>Par destination</b><ul><li><a href="/dates-limites/">Prochaines dates limites</a></li>');fs.writeFileSync(p,s2);}
}
