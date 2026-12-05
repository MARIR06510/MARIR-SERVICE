/* ============================================================
   HONORAIRES DU CABINET — le seul fichier à modifier pour vos prix.
   - Écrivez le prix entre les guillemets, par exemple : "90 €"
     ou "À partir de 120 €" ou "Sur devis".
   - Laissez "" (vide) : aucune mention d'honoraires n'apparaît sur la page.
   - Ne touchez pas aux noms à gauche (ils correspondent aux pages).
   - Après modification, envoyez uniquement ce fichier sur GitHub.
   ============================================================ */
window.HONORAIRES_NOTE = "Hors droits et taxes de l'administration."; /* Phrase optionnelle sous chaque prix, ex. : "Hors droits et taxes de l'administration." */
window.HONORAIRES_NOTES = {
  "stc-pose-plaque": "Hors coût des plaques.",
  "ants-pose-plaque": "Hors coût des plaques.",
  "ants-import-ue": "Quitus fiscal compris. Hors droits et taxes de l'administration.",
  "ants-import-hors-ue": "Hors droits et taxes de l'administration. Le certificat de conformité ou la réception DREAL reste à obtenir par le client.",
  "ants-collection": "Dossier FFVE (attestation de véhicule de collection) compris. Hors droits et taxes de l'administration.",
  "ants-coc": "Hors prix du certificat de conformité.",
  "ants-permis": "En cas de perte : timbre fiscal de 25 € en sus. Hors droits et taxes de l'administration."
};
window.HONORAIRES = {
  /* ANTS — Véhicules France */
  "ants-changement-adresse": "29 €",
  "ants-changement-titulaire": "49 €",
  "ants-coc": "79 €",
  "ants-collection": "169 €",
  "ants-csa-fiv": "49 €",
  "ants-diplomatiques": "49 €",
  "ants-duplicata": "39 €",
  "ants-import-hors-ue": "169 €",
  "ants-import-ue": "169 €",
  "ants-levee-gage": "19 €",
  "ants-modification-technique": "49 €",
  "ants-neuf": "49 €",
  "ants-non-gage": "19 €",
  "ants-occasion": "49 €",
  "ants-permis": "65 €",
  "ants-pose-plaque": "49 €",
  "ants-provenance-monaco": "99 €",
  "ants-quitus-fiscal": "69 €",
  "ants-ww-particuliers": "139 €",
  "ants-professionnels": "Sur demande",
  "ants-rectification": "49 €",
  "ants-situation-titulaire": "49 €",
  "ants-situation-vehicule": "49 €",
  /* Maritime France */
  "mf-licence-radio": "À partir de 119 €",
  "mf-mutation": "À partir de 119 €",
  "mf-vente": "À partir de 119 €",
  "mf-duplicata": "À partir de 119 €",
  "mf-neuf": "À partir de 119 €",
  "mf-occasion": "Sur devis",
  "mf-quitus-fiscal": "Sur devis",
  "mf-remotorisation": "À partir de 119 €",
  /* Maritime Monaco */
  "mm-duplicata": "À partir de 199 €",
  "mm-licence-radio": "À partir de 199 €",
  "mm-modification": "Sur devis",
  "mm-neuf": "À partir de 299 €",
  "mm-occasion": "À partir de 299 €",
  "mm-permis": "À partir de 199 €",
  "mm-securite": "",
  "mm-vente": "À partir de 299 €",
  /* STC — Véhicules Monaco */
  "stc-dispositions": "",
  "stc-estampille": "À partir de 199 €",
  "stc-gage": "À partir de 199 €",
  "stc-grande-remise": "Sur devis",
  "stc-immatriculation-provisoire": "À partir de 199 €",
  "stc-location": "À partir de 199 €",
  "stc-modification-vehicule": "À partir de 199 €",
  "stc-moto-a-la-demande": "À partir de 199 €",
  "stc-neuf": "À partir de 199 €",
  "stc-occasion": "À partir de 199 €",
  "douane-846a": "Sur devis",
  "tva-attestation": "À partir de 199 €",
  "stc-permis-international": "À partir de 199 €",
  "stc-perte-vol": "À partir de 199 €",
  "stc-pose-plaque": "49 €",
  "stc-professionnels-automobile": "Sur demande",
  "stc-remorque": "À partir de 199 €",
  "stc-remplacement": "À partir de 199 €",
  "stc-series-speciales": "Sur devis",
  "stc-sortie-fichier": "À partir de 199 €",
  "stc-taxi": "Sur devis",
  "stc-transport-sanitaire": "Sur devis"
};
(function () {
  var H = window.HONORAIRES || {};
  function run() {
    var els = document.querySelectorAll('[data-honoraires]');
    for (var i = 0; i < els.length; i++) {
      var v = H[els[i].getAttribute('data-honoraires')];
      if (typeof v === 'string' && v.replace(/\s/g, '') !== '') {
        els[i].querySelector('.hon-val').textContent = v;
        var n = els[i].querySelector('.hon-note');
        var key = els[i].getAttribute('data-honoraires');
        var N = window.HONORAIRES_NOTES || {};
        if (n && N[key]) n.textContent = N[key];
        else if (n && window.HONORAIRES_NOTE) n.textContent = window.HONORAIRES_NOTE;
        els[i].hidden = false;
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* Bouton flottant « Trouver ma démarche » sur les pages de détail */
(function(){
  if(/demarches\.html|index\.html|mentions-legales|06-contact/.test(location.pathname)||location.pathname==='/')return;
  function add(){
    var a=document.createElement('a');a.id='msa-guide-pill';a.href='demarches.html';a.textContent='Trouver ma démarche';
    a.style.cssText='position:fixed;left:16px;bottom:16px;z-index:60;display:inline-flex;align-items:center;min-height:46px;padding:0 20px;border-radius:999px;background:linear-gradient(135deg,#E3B184,#C98F5E);color:#0A1220;font:600 .86rem/1 "Public Sans",system-ui,sans-serif;text-decoration:none;box-shadow:0 14px 30px -10px rgba(0,0,0,.45)';
    document.body.appendChild(a);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();

/* msa-enbref : bandeau « En bref » + pièces à cocher sur les pages de démarche */
(function(){
  function go(){
    var main=document.querySelector('main');var pieces=document.getElementById('pieces');
    if(!main||!pieces||document.querySelector('.enbref'))return;
    var multi=pieces.querySelectorAll('details').length>1;var lis=multi?[]:[].slice.call(pieces.querySelectorAll('.doc-list li')).filter(function(l){return !l.classList.contains('subh')});
    var hs=document.querySelector('[data-honoraires]');var key=hs&&hs.getAttribute('data-honoraires');
    var H=window.HONORAIRES||{};var v=key&&H[key];v=(typeof v==='string'&&v.replace(/\s/g,''))?v:'';
    var t=(document.querySelector('h1')||{}).textContent||document.title;
    var box=document.createElement('div');box.className='enbref';
    var html='';
    if(v)html+='<div><span>Nos honoraires</span><b>'+v.replace(/</g,'&lt;')+'</b></div>';
    if(lis.length)html+='<div><span>Pièces à prévoir</span><b>'+lis.length+'</b></div>';
    html+='<p>Nous contrôlons chaque pièce avant le dépôt et suivons votre dossier jusqu\'à la remise du titre.</p><a href="https://wa.me/33613088624?text='+encodeURIComponent('Bonjour, je souhaite : '+t.trim())+'">Écrire sur WhatsApp</a>';
    box.innerHTML=html;main.insertBefore(box,main.firstChild);
    if(multi){var cc=pieces.querySelectorAll('.doc-list');[].forEach.call(cc,function(ul){[].forEach.call(ul.querySelectorAll('li:not(.subh)'),function(l){l.classList.add('tick');l.addEventListener('click',function(e){if(e.target.closest('a'))return;l.classList.toggle('ok')})})})}
    if(lis.length){
      var c=document.createElement('p');c.className='pcount';var list=pieces.querySelector('.doc-list');list.parentNode.insertBefore(c,list);
      function upd(){var n=pieces.querySelectorAll('.doc-list li.ok').length;c.textContent='Touchez une pièce pour la cocher : '+n+' prête'+(n>1?'s':'')+' sur '+lis.length}
      lis.forEach(function(l){l.classList.add('tick');l.addEventListener('click',function(e){if(e.target.closest('a'))return;l.classList.toggle('ok');upd()})});upd();
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/* Assistant de démarches (assistant.js + assistant-data.js) */
(function(){
  var cs=document.currentScript,base=cs&&cs.src?cs.src.replace(/[^\/]*$/,''):'';
  function load(src,cb){var s=document.createElement('script');s.src=base+src;s.async=false;s.onload=cb;document.head.appendChild(s)}
  function go(){load('assistant-data.js',function(){load('assistant.js')})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
