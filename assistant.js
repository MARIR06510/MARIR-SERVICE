/* Assistant de démarches — Marir Service Admin
   Sans IA, sans serveur : il guide le client à partir des fiches du site
   (pièces, honoraires, pages). Données : assistant-data.js + honoraires.js. */
(function () {
  'use strict';
  var D = window.MSA_DATA;
  if (!D || document.getElementById('msa-bot')) return;
  var H = window.HONORAIRES || {}, N = window.HONORAIRES_NOTES || {};
  var WA = 'https://wa.me/33613088624?text=';
  var MOTS = {
    'immatriculation': 'immatriculation carte grise plaque certificat',
    'carte grise': 'carte grise ants france',
    'estampille': 'estampille annuelle vignette renouvellement',
    'quitus': 'quitus fiscal import tva',
    'tva': 'tva attestation douane quitus',
    'douane': '846a douane hors union',
    'bateau': 'bateau navire plaisance yacht pavillon francisation',
    'moto': 'moto scooter deux roues',
    'plaque': 'plaque plaques pose macaron',
    'duplicata': 'duplicata perte vol certificat',
    'perte': 'perte vol duplicata',
    'vente': 'vente vendre cession sortie export',
    'demenage': 'changement adresse demenagement'
  };
  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* index des fiches : clé -> {titre, contexte} */
  var leaves = [];
  D.tree.forEach(function (c) {
    (c.z || []).forEach(function (z) {
      (z.i || []).forEach(function (it) {
        if (!D.pages[it[0]]) return;
        leaves.push({ z: z.k, k: it[0], label: it[1], ctx: c.l + ' · ' + z.l, hay: norm([it[1], c.l, c.s, z.l, z.s, D.pages[it[0]].t].join(' ')) });
      });
    });
  });
  function search(q) {
    var nq = norm(q);
    var t = nq.split(' ').filter(function (w) { return w.length > 1; });
    if (!t.length) return [];
    var mon = /monaco|monegasque|stc/.test(nq);
    var fra = /france|francais|ants|cap d ail|beausoleil|turbie|roquebrune|menton|nice|cap ferrat|villefranche|cannes|antibes/.test(nq);
    var extra = '';
    Object.keys(MOTS).forEach(function (m) { if (nq.indexOf(m) > -1) extra += ' ' + MOTS[m]; });
    if (mon && !fra) extra = extra.replace(/ants france|france/g, '');
    var x = norm(extra).split(' ');
    var seen = {};
    var r = leaves.map(function (l) {
      var s = 0;
      t.forEach(function (w) { if (l.hay.indexOf(w) > -1) s += 3; });
      x.forEach(function (w) { if (w.length > 2 && l.hay.indexOf(w) > -1) s += 1; });
      if (s > 0) {
        if (/^Un bateau/.test(l.ctx) && !/bateau|navire|yacht|voilier|jet|permis/.test(nq)) s -= 4;
        if (/immatricul|carte grise|voiture|vehicule/.test(nq) && /neuf|occasion/.test(l.k) && !/bateau|navire/.test(nq)) s += 4;
        if (mon && !fra) s += l.z === 'monaco' ? 8 : -6;
        if (fra && !mon) s += l.z === 'france' ? 8 : -6;
      }
      return { l: l, s: s };
    }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    return r.filter(function (o) { if (seen[o.l.k]) return false; seen[o.l.k] = 1; return true; }).slice(0, 4).map(function (o) { return o.l; });
  }

  /* ---------- interface ---------- */
  var css = '#msa-bot-btn{position:fixed;right:16px;bottom:16px;z-index:70;display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 20px 0 16px;border:0;border-radius:999px;background:linear-gradient(135deg,#E3B98F,#C98F5E);color:#0A1220;font:600 .92rem/1 "Public Sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 16px 36px -14px rgba(201,143,94,.85)}' +
    '#msa-bot-btn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '@media(max-width:700px){#msa-bot-btn{bottom:96px;right:14px;min-height:48px;padding:0 16px 0 14px}}' +
    '#msa-bot{position:fixed;right:16px;bottom:16px;z-index:80;width:400px;max-width:calc(100vw - 24px);height:min(640px,calc(100vh - 32px));display:none;flex-direction:column;background:#0A1220;color:#F3EDE2;border:1px solid rgba(201,143,94,.45);border-radius:22px;box-shadow:0 40px 90px -30px rgba(0,0,0,.8);overflow:hidden;font:400 .95rem/1.5 "Public Sans",system-ui,sans-serif}' +
    '#msa-bot.open{display:flex}' +
    '@media(max-width:700px){#msa-bot{right:0;left:0;bottom:0;width:100%;max-width:100%;height:88vh;border-radius:22px 22px 0 0}}' +
    '#msa-bot header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-bottom:1px solid rgba(243,237,226,.12);background:#0F1A2D}' +
    '#msa-bot header b{display:block;font:400 1.15rem/1.2 "Fraunces","Lora",Georgia,serif}#msa-bot header small{color:#9FB0C8;font-size:.78rem}' +
    '#msa-bot header button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(243,237,226,.25);background:transparent;color:#F3EDE2;font-size:1.3rem;line-height:1;cursor:pointer}' +
    '#msa-log{flex:1;overflow:auto;padding:18px;display:flex;flex-direction:column;gap:12px}' +
    '.mb-m{max-width:92%;padding:12px 15px;border-radius:16px;background:#14233D;color:#F3EDE2}' +
    '.mb-u{align-self:flex-end;background:linear-gradient(135deg,#E3B98F,#C98F5E);color:#0A1220;font-weight:500}' +
    '.mb-m h4{margin:0 0 8px;font:400 1.1rem/1.25 "Fraunces","Lora",Georgia,serif}' +
    '.mb-m ul{margin:6px 0 0;padding-left:18px}.mb-m li{margin:4px 0;font-size:.88rem;color:#DDE4EE}' +
    '.mb-price{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:rgba(201,143,94,.14);border:1px solid rgba(201,143,94,.4);font-size:.9rem}.mb-price small{display:block;color:#9FB0C8;margin-top:2px}' +
    '.mb-note{margin:10px 0 0;font-size:.76rem;color:#9FB0C8}' +
    '.mb-ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}' +
    '.mb-ch button,.mb-ch a{display:inline-flex;align-items:center;min-height:42px;padding:9px 15px;border-radius:999px;border:1px solid rgba(201,143,94,.6);background:transparent;color:#EDC9A3;font:500 .88rem/1.25 inherit;cursor:pointer;text-decoration:none;text-align:left;flex-direction:column;align-items:flex-start;justify-content:center}' +
    '.mb-ch button:hover,.mb-ch a:hover{background:rgba(201,143,94,.18)}' +
    '.mb-ch .pri{background:linear-gradient(135deg,#E3B98F,#C98F5E);border:0;color:#0A1220;font-weight:600}.mb-ch .pri:hover{filter:brightness(1.05);background:linear-gradient(135deg,#E3B98F,#C98F5E)}' +
    '.mb-ch small{display:block;font-size:.74rem;color:#9FB0C8;font-weight:400}' +
    '#msa-bot form{display:flex;gap:8px;padding:12px 14px;border-top:1px solid rgba(243,237,226,.12);background:#0F1A2D}' +
    '#msa-bot input{flex:1;min-width:0;height:46px;padding:0 16px;border-radius:999px;border:1px solid rgba(201,143,94,.5);background:#fff;color:#0A1220;font:500 .95rem/1 inherit;outline:0}#msa-bot input:focus{border-color:#C98F5E;box-shadow:0 0 0 3px rgba(201,143,94,.25)}' +
    '#msa-bot form button{width:46px;height:46px;border-radius:50%;border:0;background:linear-gradient(135deg,#E3B98F,#C98F5E);color:#0A1220;cursor:pointer;font-size:1.15rem}' +
    '@media(prefers-reduced-motion:no-preference){#msa-bot.open{animation:mbIn .35s cubic-bezier(.2,.7,.2,1)}@keyframes mbIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'msa-bot-btn'; btn.type = 'button'; btn.setAttribute('aria-haspopup', 'dialog');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>Une question ?</span>';
  var box = document.createElement('div');
  box.id = 'msa-bot'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Assistant Marir Service Admin');
  box.innerHTML = '<header><div><b>Assistant démarches</b><small>Pièces à fournir, honoraires, bonne page</small></div><button type="button" aria-label="Fermer">×</button></header><div id="msa-log" aria-live="polite"></div><form><input type="text" placeholder="Ex. : carte grise Monaco, estampille, bateau…" aria-label="Votre question" autocomplete="off"><button type="submit" aria-label="Envoyer">→</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var log = box.querySelector('#msa-log'), inp = box.querySelector('input');

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scroll() { setTimeout(function () { log.scrollTop = log.scrollHeight; }, 30); }
  function say(html, cls) { var m = el('div', 'mb-m' + (cls ? ' ' + cls : ''), html); log.appendChild(m); scroll(); return m; }
  function choices(list) {
    var w = el('div', 'mb-ch');
    list.forEach(function (c) {
      var n;
      if (c.href) { n = el('a', c.pri ? 'pri' : ''); n.href = c.href; if (c.ext) { n.target = '_blank'; n.rel = 'noopener'; } }
      else { n = el('button', c.pri ? 'pri' : ''); n.type = 'button'; n.addEventListener('click', function () { if (c.user) say(esc(c.user), 'mb-u'); c.go(); }); }
      n.innerHTML = esc(c.t) + (c.s ? '<small>' + esc(c.s) + '</small>' : '');
      w.appendChild(n);
    });
    log.appendChild(w); scroll();
  }

  function home(first) {
    say(first ? 'Bonjour, je vous aide à trouver la bonne démarche, les pièces à fournir et nos honoraires. Que souhaitez-vous faire ?' : 'Que souhaitez-vous faire d’autre ?');
    var l = D.tree.map(function (c) { return { t: c.l, s: c.s, user: c.l, go: function () { zone(c); } }; });
    choices(l);
  }
  function zone(c) {
    say('Pour quel pays ?');
    choices(c.z.map(function (z) { return { t: z.l, s: z.s, user: z.l, go: function () { items(c, z); } }; }).concat([{ t: '← Retour', go: function () { home(false); } }]));
  }
  function items(c, z) {
    say('Quelle est votre situation ?');
    var l = z.i.filter(function (i) { return D.pages[i[0]]; }).map(function (i) { return { t: i[1], user: i[1], go: function () { fiche(i[0], c, z); } }; });
    l.push({ t: '← Retour', go: function () { zone(c); } });
    choices(l);
  }
  function fiche(k, c, z) {
    var p = D.pages[k]; if (!p) return;
    var h = '<h4>' + esc(p.t) + '</h4>';
    if (p.d && p.d.length) h += 'Pièces à fournir :<ul>' + p.d.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>';
    else h += 'La liste des pièces est détaillée sur la page de la démarche.';
    var pr = p.h && H[p.h];
    if (typeof pr === 'string' && pr.replace(/\s/g, '')) {
      h += '<div class="mb-price"><b>Nos honoraires : ' + esc(pr) + '</b><small>' + esc(N[p.h] || window.HONORAIRES_NOTE || '') + '</small></div>';
    }
    h += '<p class="mb-note">Informations indicatives : nous confirmons votre dossier avant tout dépôt.</p>';
    var fm = say(h);
    var l = [{ t: 'Écrire sur WhatsApp', pri: true, href: WA + encodeURIComponent('Bonjour, je souhaite des renseignements : ' + p.t + '.'), ext: true },
      { t: 'Voir la page de la démarche', href: k + '.html' }];
    if (p.s) l.push({ t: 'Calculer le coût', href: p.s });
    l.push({ t: 'Autre démarche', go: function () { home(false); } });
    choices(l);
    setTimeout(function () { log.scrollTop = fm.offsetTop - 10; }, 60);
  }
  function free(q) {
    say(esc(q), 'mb-u');
    var r = search(q);
    if (!r.length) {
      say('Je ne trouve pas cette démarche dans nos fiches. Le plus simple est de nous écrire : nous vous répondons rapidement.');
      choices([{ t: 'Écrire sur WhatsApp', pri: true, href: WA + encodeURIComponent('Bonjour, ma question : ' + q), ext: true }, { t: 'Voir toutes les démarches', go: function () { home(false); } }]);
      return;
    }
    say('Voici ce qui correspond le mieux :');
    choices(r.map(function (l) { return { t: l.label, s: l.ctx, go: function () { fiche(l.k); } }; }).concat([{ t: 'Autre question', go: function () { home(false); } }]));
  }

  var started = false;
  function open() {
    box.classList.add('open'); btn.style.display = 'none';
    if (!started) { started = true; home(true); }
    setTimeout(function () { inp.focus({ preventScroll: true }); }, 60);
  }
  function close() { box.classList.remove('open'); btn.style.display = ''; btn.focus({ preventScroll: true }); }
  btn.addEventListener('click', open);
  box.querySelector('header button').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
  box.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; inp.value = ''; free(v); });
  if (/[?&]assistant=1/.test(location.search)) open();
})();
