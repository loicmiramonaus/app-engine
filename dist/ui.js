var LL = (function(){
var VERSION = "1.0.8", MOUNTS = 0;
var L = {
sauvegarder:"Sauvegarder", sauvegardeEnCours:"Sauvegarde en cours…", evaluer:"Faire évaluer mon niveau", envoi:"Envoi…", envoye:"Envoyé",
retour:"Retour au tableau de bord", sauverPuisRevenir:"Sauvegarder puis revenir", revenirSans:"Revenir sans sauvegarder", pasSauve:"Tes résultats ne sont pas encore sauvegardés.",
poser:"Poser une question", poserPh:"Ta question sur ce point", envoyerQ:"Envoyer la question", questionEnvoyee:"Question envoyée", questionVide:"Écris ta question d'abord.",
precedent:"Précédent", suivant:"Suivant", valider:"Valider", indice:"Indice", jeSaisPas:"Je ne sais pas", question:"Question", sur:"sur",
revue:"Vérifier mes réponses", nonRepondu:"Sans réponse", repondu:"Répondu", soumettre:"Rendre le test", confirmer:"Confirmer et rendre", annuler:"Annuler",
confirmTxt:"Tu ne pourras plus modifier tes réponses.", manque:"Réponds à toutes les questions (ou « Je ne sais pas ») avant de rendre.", reponseVide:"Réponds d'abord.",
resultat:"Résultat", correction:"Correction", taReponse:"Ta réponse", lancerTest:"Passer le test", trouPh:"Le mot manquant ou la phrase entière", trouAide:"Écris le mot manquant ou la phrase entière : les deux sont acceptés.", bonneReponse:"Bonne réponse", correct:"Correct", incorrect:"À revoir", orthographe:"Juste, mais attention à l'orthographe : {x}",
ecritEnvoye:"Envoyé à Claude pour évaluation", parFormat:"Par format", indicesUtilises:"Indices utilisés", aucune:"aucune",
ecouter:"Écouter", stop:"Arrêter", phrasePrec:"Phrase précédente", phraseSuiv:"Phrase suivante", vitesse:"Vitesse", audioIndispo:"L'audio n'est pas disponible sur cet appareil : cette question n'est pas comptée.",
ordreAide:"Touche les mots dans l'ordre.", effacer:"Effacer", assocAide:"Touche un élément à gauche, puis son correspondant à droite.",
ecritPh:"Écris ta réponse ici", mots:"mots", motsMin:"Écris au moins {n} mots.",
commencer:"Commencer", continuer:"Continuer", terminer:"Terminer", lecon:"Leçon", objectifs:"Objectifs", duree:"Durée", competences:"Compétences", pourquoi:"Pourquoi c'est utile",
intro:"Introduction", explications:"Explications", exemples:"Exemples", erreurs:"Erreurs courantes", resume:"Résumé", pratique:"Pratique",
quoi:"Ce que c'est", quand:"Quand l'utiliser", construction:"Construction", affirmatif:"Affirmatif", negatif:"Négatif", interrogatif:"Question", logique:"Pourquoi ça marche ainsi",
comparaison:"Comparaison avec ta langue", contraste:"À ne pas confondre", prononciation:"Prononciation", enSavoirPlus:"En savoir plus",
faux:"Faux", juste:"Juste", verifier:"Vérifier", bravo:"Exact.", pasTout:"Pas tout à fait.", commencerPratique:"Commencer la pratique", vocabulaire:"Vocabulaire clé", regles:"Règles", points:"Points principaux",
programme:"Ton programme du jour", revisions:"Révisions", controle:"Contrôle", nouvelleLecon:"Nouvelle leçon", pratiqueLibre:"Pratique libre", revisionCiblee:"Révision ciblée",
faites:"faites", aFaire:"à faire", aucuneDue:"aucune aujourd'hui", demain:"demain", aRepasser:"à repasser",
continuerQuandMeme:"Continuer quand même", dejaFaite:"Tu as déjà fait ta leçon du jour. Le mieux est de laisser reposer : la pratique libre consolide ce que tu viens d'apprendre.",
controleAFaire:"Commence par le contrôle de {x} : il vérifie ce que tu as retenu.", controleARepasser:"Le contrôle de {x} n'est pas encore réussi. Le repasser d'abord t'évitera des lacunes.",
passerControle:"Passer le contrôle", reviserPuisRepasser:"Réviser puis repasser le contrôle", faireRevisions:"Faire mes révisions",
apprendre:"Apprendre", reviser:"Réviser", vieReelle:"Vie réelle", evaluer2:"Évaluer", progression:"Progression", reglages:"Réglages", mesCours:"Mes cours",
aRetravailler:"À retravailler", relire:"Relire (5 min)", niveaux:"Niveaux", nonEvalue:"Non évalué",
enregistrer:"Enregistrer", enregistrementEnvoye:"Réglages envoyés à Claude pour sauvegarde.", testerVoix:"Tester la voix", voix:"Voix", voixAuto:"Automatique (la plus claire)",
testerApp:"Tester l'application", ecranOk:"écran", appareil:"appareil", aucuneVoix:"Aucune voix claire n'est disponible pour cette langue sur cet appareil.",
competence:"Compétence", dureeMin:"Durée", focus:"Point à travailler (facultatif)", ceQueJeVeux:"Ce que je veux travailler", ceQueJeVeuxPh:"Par exemple : les verbes irréguliers au passé",
mixRecommande:"Mix recommandé", lancer:"Lancer la pratique", choisirComp:"Choisis une compétence.", choisirDuree:"Choisis une durée.", aucun:"Aucun",
lancementTitre:"Apprendre une langue", lancementSous:"Reprends là où tu t'es arrêté ou commence une nouvelle langue.", reprendre:"Reprendre ma session ({x})", derniereActivite:"Dernière activité",
aucuneSession:"Aucune session enregistrée pour l'instant.", nouvelleSession:"Lancer une nouvelle session", langueCible:"Langue à apprendre", langueMaternelle:"Langue maternelle",
autreLangue:"Autre langue…", quelleLangue:"Quelle langue ?", sessionExiste:"Une session {x} existe déjà.", reprendreExistante:"Reprendre la session existante", recommencer:"Recommencer à zéro (l'ancienne est conservée)",
choisirCible:"Choisis la langue à apprendre.", choisirMaternelle:"Choisis ta langue maternelle.", ecrireLangue:"Écris le nom de la langue.", languesIdentiques:"La langue à apprendre doit être différente de ta langue maternelle.",
sauvegardeOk:"✓ Sauvegardé", sauvegardeKo:"La sauvegarde n'a pas abouti", rienEnregistre:"Rien n'a été enregistré. Tu peux réessayer ou revenir au tableau de bord sans sauvegarder.", reessayer:"Réessayer la sauvegarde"
};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function fmt(s, x){ return String(s).replace("{x}", x).replace("{n}", x); }
function norm(s){ return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"'").replace(/[.,!?;:"«»]/g,"").replace(/\s+/g," ").trim(); }
function send(obj){ try { if (typeof sendPrompt !== "function") return false; sendPrompt("[session-langue] " + JSON.stringify(obj)); return true; } catch(e){ return false; } }
function stamp(){ return typeof DAILY !== "undefined" ? DAILY.stamp() : { date_locale:"", fuseau:"" }; }
function css(){
if (document.getElementById("ll-css")) return;
var st = document.createElement("style"); st.id = "ll-css";
st.textContent =
".ll-root{--acc:var(--text-accent,#2f6fed);--acc-t:var(--bg-accent,rgba(47,111,237,.12));--fg:var(--text-primary,#1c1f26);--mut:var(--text-secondary,#5b6270);--bd:var(--border-strong,#d7dbe3);--bg:var(--surface-2,#fff);--bg2:var(--bg-neutral,#f5f7fb);--err:var(--text-danger,#c62828);--ok:var(--text-success,#2e7d32);--warn:var(--text-warning,#b26a00);color:var(--fg);font-size:15px;line-height:1.55;padding:.25rem 0}"+
".ll-root *{box-sizing:border-box}.ll-root h2{font-size:18px;font-weight:500;margin:.2rem 0 .4rem}.ll-root h3{font-size:16px;font-weight:500;margin:.9rem 0 .3rem}.ll-root p{margin:.3rem 0}"+
".ll-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}"+
".ll-mut{color:var(--mut);font-size:13px}.ll-err{color:var(--err);font-size:13px;margin-top:.3rem}.ll-ok{color:var(--ok);font-size:13px;margin-top:.3rem}"+
".ll-card{background:var(--bg);border:0.5px solid var(--bd);border-radius:12px;padding:.8rem 1rem;margin:.5rem 0}"+
".ll-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:.6rem}.ll-between{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}"+
".ll-root button{font:inherit;font-size:14px;cursor:pointer;border-radius:var(--radius,8px);padding:.45rem .85rem;border:0.5px solid var(--bd);background:transparent;color:var(--fg);min-height:40px}"+
".ll-root button.pri{background:var(--fill-primary,#191919);border-color:var(--fill-primary,#191919);color:var(--on-primary,#fff);font-weight:500}"+
".ll-root button:focus-visible,.ll-root input:focus-visible,.ll-root textarea:focus-visible,.ll-root select:focus-visible,.ll-root [tabindex]:focus-visible{outline:3px solid var(--acc);outline-offset:2px}"+
".ll-root input[type=text],.ll-root textarea,.ll-root select{font:inherit;width:100%;padding:.45rem .6rem;border-radius:var(--radius,8px);border:0.5px solid var(--bd);background:var(--bg);color:var(--fg)}"+
".ll-root textarea{min-height:5rem}"+
".ll-opt{display:block;width:100%;text-align:left;margin:.3rem 0}.ll-opt.sel,.ll-chip.sel{border:2px solid var(--acc)!important;background:var(--acc-t)!important}"+
".ll-opt.idk{border-style:dashed!important;color:var(--mut)}.ll-opt.good{border:2px solid var(--ok)!important}.ll-opt.bad{border:2px solid var(--err)!important}"+
".ll-chip{border-radius:999px!important;padding:.3rem .8rem!important;min-height:36px!important}"+
".ll-bar{height:6px;background:var(--bg2);border-radius:999px;overflow:hidden;margin:.4rem 0}.ll-bar i{display:block;height:100%;background:var(--acc)}"+
".ll-grid{display:flex;flex-wrap:wrap;gap:6px;margin:.5rem 0}.ll-grid button{min-width:40px;min-height:36px;padding:.2rem .4rem;font-size:13px}"+
".ll-grid button.done{background:var(--acc-t)}.ll-grid button.idk{border-style:dashed}.ll-grid button.cur{border:2px solid var(--acc)}"+
".ll-tabs{display:flex;gap:4px;flex-wrap:wrap;border-bottom:0.5px solid var(--bd);margin:.4rem 0 .6rem}.ll-tabs button{border:0;border-bottom:3px solid transparent;border-radius:0;min-height:38px}"+
".ll-tabs button[aria-selected=true]{border-bottom-color:var(--acc);color:var(--acc);font-weight:500}"+
".ll-panel{border-left:4px solid var(--acc);background:var(--bg2);border-radius:0;padding:.6rem .8rem;margin:.5rem 0}"+
".ll-good{border-left:4px solid var(--ok)}.ll-bad{border-left:4px solid var(--err)}"+
".ll-ex{margin:.25rem 0;padding-left:1.1rem}.ll-ex li{margin:.35rem 0}.ll-tr{color:var(--mut);font-style:italic;font-size:13px}"+
".ll-word{display:inline-block;margin:3px}.ll-kv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin:.5rem 0}"+
".ll-metric{background:var(--bg2);border-radius:var(--radius,8px);padding:.7rem}.ll-metric b{display:block;font-size:20px;font-weight:500}"+
".ll-nav{display:flex;flex-wrap:wrap;gap:6px;margin:.6rem 0}.ll-nav button{font-size:13px;min-height:36px;padding:.3rem .6rem}"+
".ll-step{display:flex;gap:10px;align-items:center;padding:.5rem 0;border-bottom:0.5px solid var(--bd)}.ll-step:last-child{border-bottom:0}"+
".ll-dot{width:10px;height:10px;border-radius:50%;background:var(--bd);flex:none}.ll-dot.done{background:var(--ok)}.ll-dot.now{background:var(--acc)}"+
"details.ll-more{margin:.4rem 0}details.ll-more summary{cursor:pointer;color:var(--acc)}";
document.head.appendChild(st);
}
function labels(ui){ if (ui) Object.keys(ui).forEach(function(k){ if (typeof ui[k] === "string" && ui[k]) L[k] = ui[k]; }); }
function Screen(root, spec, name, test){
var self = this, SENT = [];
this.root = root; this.spec = spec; this.SENT = SENT; this.hasT = typeof LLTR !== "undefined";
if (typeof LLDBG !== "undefined") LLDBG.init({ root:root, ecran:name, version:"moteur " + VERSION, langue:spec.langue || "", test:!!test,
traduction:!!spec.code, ui:spec.uiDebug, etat:function(){ return self.snapshot ? self.snapshot() : null; } });
if (this.hasT && spec.code) LLTR.init({ root:root, target:spec.code, targetName:spec.langue || "", native:spec.maternelle || "Français",
nativeCode:spec.codeMaternelle || "fr", level:spec.niveau || "A2", enabled:!test, dir:spec.dir || "ltr", mode:spec.mode || "mot",
gloss:spec.gloss || {}, sent:SENT, ui:spec.uiTraduction, defFirst:spec.definitionDabord !== false,
speak:function(txt){ AUDIO.play(txt, { lang:spec.code, level:spec.niveau }); },
onMode:function(m){ spec.mode = m; } });
this.tOn = this.hasT && !!spec.code;
}
Screen.prototype.t = function(pair){
if (pair == null) return "";
if (typeof pair === "string") pair = [pair, ""];
if (!this.tOn) return '<span lang="' + esc(this.spec.code || "") + '">' + esc(String(pair[0]).replace(/\|/g, "")) + '</span>';
this.SENT.push([String(pair[0]), String(pair[1] || "")]);
return LLTR.sentence(this.SENT.length - 1);
};
Screen.prototype.toolbar = function(){ return this.tOn ? LLTR.toolbar() : ""; };
Screen.prototype.recall = function(id, R){
if (!this.tOn || !R) return "";
var self = this, r = {}; Object.keys(R).forEach(function(k){ r[k] = R[k]; });
r.ex = (R.ex || []).map(function(p){ self.SENT.push([String(p[0]), String(p[1] || "")]); return self.SENT.length - 1; });
r.complet = (R.complet || []).map(function(sec){ return { titre:sec.titre, texte:sec.texte, plus:sec.plus,
ex:(sec.ex || []).map(function(p){ self.SENT.push([String(p[0]), String(p[1] || "")]); return self.SENT.length - 1; }) }; });
if (!r.biblio && this.spec.biblio) r.biblio = this.spec.biblio;
return LLTR.recall(id, r);
};
Screen.prototype.paint = function(html){
var root = this.root, a = document.activeElement, fid = a && root.contains(a) ? a.id : null, ss = null, se = null;
if (fid && a.setSelectionRange && typeof a.selectionStart === "number"){ ss = a.selectionStart; se = a.selectionEnd; }
this.SENT.length = 0;
var body = html.call(this);
root.innerHTML = '<div class="ll-root">' + body + (typeof LLDBG !== "undefined" ? LLDBG.footer() : "") + '</div>';
if (this.tOn) LLTR.restore();
if (typeof LLDBG !== "undefined") LLDBG.restore();
if (fid){ var el = document.getElementById(fid); if (el){ el.focus(); if (ss !== null && el.setSelectionRange){ try { el.setSelectionRange(ss, se); } catch(e){} } } }
};
Screen.prototype.setTest = function(on){ if (this.tOn) LLTR.setEnabled(!on); };
function askBox(st, key, ctx){
var a = st.ask[key] || (st.ask[key] = { open:false, text:"", err:"", sent:false });
var id = "ll-ask-" + key.replace(/[^a-z0-9_-]/gi, "_");
var h = '<div class="ll-ask"><button type="button" id="' + id + '-b" data-ask="' + esc(key) + '" aria-expanded="' + a.open + '">' + esc(L.poser) + ' ↗</button>';
if (a.open){
h += '<label class="ll-sr" for="' + id + '-t">' + esc(L.poserPh) + '</label><textarea id="' + id + '-t" data-askt="' + esc(key) + '" placeholder="' + esc(L.poserPh) + '">' + esc(a.text) + '</textarea>';
h += '<div class="ll-row"><button type="button" class="pri" id="' + id + '-s" data-asks="' + esc(key) + '">' + esc(L.envoyerQ) + '</button></div>';
if (a.err) h += '<div class="ll-err" role="alert">' + esc(a.err) + '</div>';
}
if (a.sent) h += '<div class="ll-ok" role="status">' + esc(L.questionEnvoyee) + '</div>';
return h + '</div>';
}
function askEvents(screen, st, ctxOf){
screen.root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("[data-ask],[data-asks]"); if (!b) return;
if (b.hasAttribute("data-ask")){ var k = b.getAttribute("data-ask"), a = st.ask[k]; a.open = !a.open; a.err = ""; a.sent = false; screen.render();
var t = document.getElementById("ll-ask-" + k.replace(/[^a-z0-9_-]/gi, "_") + "-t"); if (t) t.focus(); return; }
var k2 = b.getAttribute("data-asks"), a2 = st.ask[k2];
if (!a2.text.trim()){ a2.err = L.questionVide; screen.render(); return; }
var c = ctxOf(k2) || {}; c.action = "question"; c.question = a2.text.trim(); c.langue = screen.spec.langue || ""; c.niveau = screen.spec.niveau || "";
if (send(c)){ a2.sent = true; a2.open = false; a2.text = ""; } else a2.err = L.questionVide;
screen.render();
});
screen.root.addEventListener("input", function(ev){ var k = ev.target.getAttribute && ev.target.getAttribute("data-askt"); if (k){ st.ask[k].text = ev.target.value; st.ask[k].err = ""; } });
}
function endButtons(st, suite){
var h = '<div class="ll-row">';
(suite || []).forEach(function(s, i){ h += '<button type="button" id="ll-suite-' + i + '" data-suite="' + i + '"' + (s.primaire ? ' class="pri"' : '') + '>' + esc(s.label) + ' ↗</button>'; });
h += '</div><div class="ll-row">';
h += '<button type="button" id="ll-save" data-end="save"' + (st.save ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(st.save ? L.sauvegardeEnCours : L.sauvegarder) + ' ↗</button>';
h += '<button type="button" id="ll-eval" data-end="eval"' + (st.evalSent ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(st.evalSent ? L.envoye : L.evaluer) + ' ↗</button>';
h += '<button type="button" id="ll-dash" data-end="dash">' + esc(L.retour) + ' ↗</button></div>';
if (st.dashPanel) h += '<div class="ll-panel" role="group"><p>' + esc(L.pasSauve) + '</p><div class="ll-row"><button type="button" class="pri" id="ll-dash-save" data-end="dash-save">' + esc(L.sauverPuisRevenir) + ' ↗</button><button type="button" id="ll-dash-nosave" data-end="dash-nosave">' + esc(L.revenirSans) + ' ↗</button></div></div>';
return h;
}
function endEvents(screen, st, reportFn, suite){
screen.root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("[data-end],[data-suite]"); if (!b) return;
if (b.hasAttribute("data-suite")){ var s = suite[+b.getAttribute("data-suite")]; var o = {}; Object.keys(s.action || {}).forEach(function(k){ o[k] = s.action[k]; }); o.rapport = reportFn(); send(o); st.save = st.save || !!s.sauvegarde; return; }
var a = b.getAttribute("data-end"), rep = reportFn();
if (a === "save" && !st.save){ if (send({ action:"sauvegarder", evenement:rep })) st.save = true; screen.render(); }
else if (a === "eval" && !st.evalSent){ if (send({ action:"evaluer_niveau", rapport:rep })) st.evalSent = true; screen.render(); }
else if (a === "dash"){ if (!st.save){ st.dashPanel = true; screen.render(); var p = document.getElementById("ll-dash-save"); if (p) p.focus(); } else send({ action:"ouvrir_tableau_de_bord", sauvegarde:true, evenement:rep }); }
else if (a === "dash-save"){ send({ action:"ouvrir_tableau_de_bord", sauvegarder:true, evenement:rep }); st.save = true; st.dashPanel = false; screen.render(); }
else if (a === "dash-nosave"){ send({ action:"ouvrir_tableau_de_bord", sauvegarder:false, evenement:rep }); st.dashPanel = false; screen.render(); }
});
}
function player(id, st){
if (!AUDIO.supported()) return '<div class="ll-err">' + esc(L.audioIndispo) + '</div>';
var p = st.audio[id] || { playing:false, i:0, n:0 };
var h = '<div class="ll-row" role="group" aria-label="Audio">';
h += '<button type="button" id="ll-play-' + id + '" data-play="' + id + '" data-dbg-silent>' + esc(p.playing ? L.stop : L.ecouter) + '</button>';
h += '<button type="button" id="ll-prev-' + id + '" data-pprev="' + id + '" data-dbg-silent aria-label="' + esc(L.phrasePrec) + '">‹</button>';
h += '<button type="button" id="ll-next-' + id + '" data-pnext="' + id + '" data-dbg-silent aria-label="' + esc(L.phraseSuiv) + '">›</button></div>';
h += '<div class="ll-row" role="group" aria-label="' + esc(L.vitesse) + '">' + [0.6, 0.75, 0.9, 1].map(function(r){
var on = Math.abs(AUDIO.rate(st.niveau) - r) < 0.01;
return '<button type="button" class="ll-chip' + (on ? ' sel' : '') + '" id="ll-rate-' + id + '-' + String(r).replace(".", "") + '" data-rate="' + r + '" aria-pressed="' + on + '">' + r + '×</button>'; }).join("") + '</div>';
return h;
}
function audioEvents(screen, st, linesOf){
screen.root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("[data-play],[data-pprev],[data-pnext],[data-rate]"); if (!b) return;
if (b.hasAttribute("data-rate")){ AUDIO.setRate(+b.getAttribute("data-rate")); screen.render(); return; }
var id = b.getAttribute("data-play") || b.getAttribute("data-pprev") || b.getAttribute("data-pnext");
var onState = function(s){ st.audio[id] = s; var btn = document.getElementById("ll-play-" + id); if (btn) btn.textContent = s.playing ? L.stop : L.ecouter; };
if (b.hasAttribute("data-play")){ var p = st.audio[id]; if (p && p.playing) AUDIO.stop(); else AUDIO.play(linesOf(id), { lang:screen.spec.code, level:screen.spec.niveau, onState:onState }); }
else if (b.hasAttribute("data-pprev")) AUDIO.prev(); else AUDIO.next();
});
}
function coursCarnet(spec, sc, date){
var X = spec.explications || [], R = spec.resume || {}, num = /l0*(\d+)$/i.exec(spec.cible || "");
function tx(v){ return Array.isArray(v) ? v[0] : (v || ""); }
function pair(v){ return Array.isArray(v) ? [v[0] || "", v[1] || ""] : [String(v || ""), ""]; }
function exn(e){ return [e[0] || "", (e[1] || "") + (e[2] ? " (" + e[2] + ")" : "")]; }
function strip(t){ return String(t || "").replace(/^\s*\d+\.\s*/, ""); }
function joinS(a){ return a.filter(Boolean).map(function(x){ x = String(x).trim(); return /[.!?…»)]$/.test(x) ? x : x + "."; }).join(" "); }
var complet = [];
if (spec.pourquoi || (spec.objectifs || []).length) complet.push({ titre:"Pourquoi cette leçon", texte:joinS([spec.pourquoi].concat((spec.objectifs || []).map(function(o){ return "Objectif : " + o; }))) });
if ((spec.dialogue || []).length) complet.push({ titre:"Mise en situation", texte:"Le dialogue de départ, à relire en repérant les formes de la leçon.", ex:spec.dialogue.map(function(d){ return [(d.qui ? d.qui + " : " : "") + (d.texte || ""), d.trad || ""]; }) });
X.forEach(function(e){
var t = strip(e.titre), c = e.construction || {}, ex = e.ex || [];
complet.push({ titre:t, texte:joinS([e.quoi, e.quand ? "Quand l'utiliser : " + e.quand : ""]), ex:ex.slice(0, 3).map(exn) });
var cons = [];
if (c.aff) cons.push("Affirmatif : " + tx(c.aff) + (pair(c.aff)[1] ? " (" + pair(c.aff)[1] + ")" : ""));
if (c.neg) cons.push("Négatif : " + tx(c.neg) + (pair(c.neg)[1] ? " (" + pair(c.neg)[1] + ")" : ""));
if (c.q) cons.push("Question : " + tx(c.q) + (pair(c.q)[1] ? " (" + pair(c.q)[1] + ")" : ""));
if (c.exceptions) cons.push("À savoir : " + c.exceptions);
if (e.prononciation) cons.push("Prononciation : " + e.prononciation);
if (cons.length) complet.push({ titre:t + " · comment on le construit", texte:joinS(cons) });
var why = [e.pourquoi ? "Pourquoi : " + e.pourquoi : "", e.comparaison ? "Comparaison avec le français : " + e.comparaison : "", e.contraste ? "À ne pas confondre : " + e.contraste : ""];
if (why.join("") || ex.length > 3) complet.push({ titre:t + " · logique et pièges", texte:joinS(why), ex:ex.slice(3).map(exn).concat((e.plus_ex || []).map(exn)), plus:e.plus || "" });
});
if ((spec.erreurs || []).length) complet.push({ titre:"Erreurs fréquentes", texte:joinS(spec.erreurs.map(function(m){ return "« " + m.faux + " » → « " + m.juste + " » : " + (m.pourquoi || ""); })), ex:spec.erreurs.map(function(m){ return [m.juste, m.trad || ""]; }) });
if ((R.vocab || []).length) complet.push({ titre:"Vocabulaire clé", texte:R.vocab.map(function(v){ return v[0] + " = " + v[1]; }).join(" · ") + "." });
var quiz = [];
X.forEach(function(e){ var k = e.check; if (k && k.choix) quiz.push({ q:tx(k.q), trad:pair(k.q)[1], choix:k.choix, bonne:k.bonne, expl:k.expl || "" }); });
((spec.pratique || {}).items || []).forEach(function(it){
if (it.format !== "qcm" || /défi|defi|révision|revision/i.test(it.section || "")) return;
quiz.push({ q:tx(it.q), trad:pair(it.q)[1], choix:it.choix, bonne:it.bonne, expl:it.expl || "" });
});
var piege = ((spec.erreurs || [])[0] ? "« " + spec.erreurs[0].faux + " » → « " + spec.erreurs[0].juste + " ». " : "") + ((R.points || []).filter(function(p){ return /piège/i.test(p); })[0] || "");
var cons2 = X.map(function(e){ var c = e.construction || {}; return c.aff ? strip(e.titre).split(":")[0].trim() + " : " + tx(c.aff) : ""; }).filter(Boolean).join(" · ");
var out = { id:spec.cible || "", titre:spec.titre || "", langue:spec.langue || "", code:spec.code || "", maternelle:spec.maternelle || "", codeMaternelle:spec.codeMaternelle || "", dir:spec.dir || "ltr",
niveau:spec.niveau || "", date:date || "", ordre:num ? +num[1] : null, bloc:spec.bloc || "",
notions:X.map(function(e){ return strip(e.titre).split(":")[0].trim(); }),
fiche:{ regle:joinS(R.regles || []), construction:cons2, quand:joinS(X.map(function(e){ return e.quand ? strip(e.titre).split(":")[0].trim() + " : " + e.quand : ""; })), piege:piege.trim(), ex:(spec.exemples || []).map(exn) },
complet:complet, quiz:quiz, gloss:spec.gloss || {} };
if (sc) out.pratique = { score:sc.ok, total:sc.total, pct:sc.pct, date:date || "" };
return out;
}
function quiz(root, spec){
var mode = spec.mode || "pratique", isTest = mode === "controle" || mode === "placement";
var items = spec.items || [], N = items.length;
var st = { i:0, ans:{}, hints:{}, checked:{}, submitted:false, review:false, confirm:false, err:"", ask:{}, audio:{}, niveau:spec.niveau,
save:false, evalSent:false, dashPanel:false, t0:Date.now(), ordre:{}, assoc:{}, feedback:spec.feedback || "fin" };
var sc = new Screen(root, spec, "quiz-" + mode, isTest);
sc.snapshot = function(){ return { mode:mode, position:st.i, reponses:st.ans, soumis:st.submitted }; };
var hasAudioSupport = AUDIO.supported();
function counted(it){ return it.format !== "ecrit" && !(it.format === "ecoute" && !hasAudioSupport); }
function isAnswered(k){ var a = st.ans[k]; if (a === undefined || a === null) return false; if (a === "__idk__") return true;
var it = items[k]; if (it.format === "ordre") return (a || []).length === (it.mots || []).length;
if (it.format === "assoc") return Object.keys(a || {}).length === (it.paires || []).length;
if (it.format === "ecrit" || it.format === "trou") return String(a).trim().length > 0; return true; }
function correctOf(it){
if (it.format === "qcm" || it.format === "ecoute") return it.choix[it.bonne];
if (it.format === "trou"){ var r0 = (it.reponses || [])[0] || "", ph0 = trouPhrase(it, r0); return ph0 ? r0 + " → " + ph0 : r0; }
if (it.format === "ordre") return it.reponse || (it.mots || []).join(" ");
if (it.format === "assoc") return (it.paires || []).map(function(p){ return p[0] + " = " + p[1]; }).join(" ; ");
return "";
}
function trouPhrase(it, r){ var q = Array.isArray(it.q) ? it.q[0] : it.q; q = String(q || "").replace(/\|/g, ""); return q.indexOf("___") >= 0 ? q.split("___").join(r).replace(/\s+(['’])/g, "$1") : ""; }
function trouOk(it, a){ var na = norm(a); if (!na) return false;
if ((it.reponses || []).some(function(r){ var ph = trouPhrase(it, r); return norm(r) === na || (ph && norm(ph) === na); })) return true;
return !!typoOf(it, a); }
var CONFUS = ["quite|quiet","affect|effect","advise|advice","later|latter","dessert|desert","loose|loser","whose|whole","since|sense","though|through","quiet|quite"];
function isEnding(x, base){ return ["s","d","r","n","y"].indexOf(x) >= 0 || (x === "t" && /[nlm]$/.test(base)); }
function dist1(x, y){
if (x === y) return false; var lx = x.length, ly = y.length; if (Math.abs(lx - ly) > 1) return false;
var i = 0; while (i < lx && i < ly && x[i] === y[i]) i++;
if (lx === ly){ if (x.slice(i + 1) === y.slice(i + 1)) return true; return i + 1 < lx && x[i] === y[i + 1] && x[i + 1] === y[i] && x.slice(i + 2) === y.slice(i + 2); }
return lx > ly ? x.slice(i + 1) === y.slice(i) : x.slice(i) === y.slice(i + 1);
}
function typoOf(it, a){
if (it.strict || it.format !== "trou") return "";
var wa = norm(a).split(" "), found = "";
(it.reponses || []).some(function(r){
var cands = [r]; var ph = trouPhrase(it, r); if (ph) cands.push(ph);
return cands.some(function(c){
var wc = norm(c).split(" "); if (wc.length !== wa.length) return false;
var diff = -1;
for (var j = 0; j < wc.length; j++){ if (wc[j] !== wa[j]){ if (diff >= 0) return false; diff = j; } }
if (diff < 0) return false;
var good = wc[diff], typed = wa[diff];
if (good.length < 5 || !/^[a-z]+$/.test(good + typed)) return false;
var lg = good.length > typed.length ? good : typed, sh = lg === good ? typed : good;
if (lg.indexOf(sh) === 0 && isEnding(lg.slice(sh.length), sh)) return false;
if (CONFUS.indexOf(good + "|" + typed) >= 0 || CONFUS.indexOf(typed + "|" + good) >= 0) return false;
if (!dist1(good, typed)) return false;
found = good; return true;
});
});
return found;
}
function isRight(k){
var it = items[k], a = st.ans[k]; if (a === undefined || a === "__idk__") return false;
if (it.format === "qcm" || it.format === "ecoute") return a === it.bonne;
if (it.format === "trou") return trouOk(it, a);
if (it.format === "ordre") return norm((a || []).map(function(j){ return it.mots[j]; }).join(" ")) === norm(it.reponse || it.mots.join(" "));
if (it.format === "assoc") return (it.paires || []).every(function(p, j){ return a[j] === j; });
return false;
}
function userText(k){
var it = items[k], a = st.ans[k]; if (a === undefined) return ""; if (a === "__idk__") return L.jeSaisPas;
if (it.format === "qcm" || it.format === "ecoute") return it.choix[a];
if (it.format === "ordre") return (a || []).map(function(j){ return it.mots[j]; }).join(" ");
if (it.format === "assoc") return Object.keys(a).map(function(j){ return it.paires[j][0] + " = " + it.paires[a[j]][1]; }).join(" ; ");
return String(a);
}
function score(){
var ok = 0, tot = 0, idk = 0, byF = {}, bySec = {};
items.forEach(function(it, k){
if (!counted(it)) return; tot++; var r = isRight(k); if (r) ok++; if (st.ans[k] === "__idk__") idk++;
var f = it.format; byF[f] = byF[f] || { ok:0, total:0 }; byF[f].total++; if (r) byF[f].ok++;
var s = it.section || it.competence || ""; if (s){ bySec[s] = bySec[s] || { ok:0, total:0, jeNeSaisPas:0 }; bySec[s].total++; if (r) bySec[s].ok++; if (st.ans[k] === "__idk__") bySec[s].jeNeSaisPas++; }
});
return { ok:ok, total:tot, pct: tot ? Math.round(ok * 100 / tot) : 0, jeNeSaisPas:idk, par_format:byF, par_section:bySec };
}
function report(){
var s = score();
return { ecran:"quiz", mode:mode, titre:spec.titre || "", cible:spec.cible || "", langue:spec.langue || "", niveau:spec.niveau || "",
date_locale:stamp().date_locale, fuseau:stamp().fuseau, duree_s:Math.round((Date.now() - st.t0) / 1000), score:s,
indices_utilises:Object.keys(st.hints).length,
items:items.map(function(it, k){ return { n:k + 1, format:it.format, section:it.section || it.competence || "", notion:it.notion || "",
question:String(it.q || it.consigne || "").replace(/\|/g, ""), reponse:userText(k), correct:counted(it) ? isRight(k) : null,
bonne_reponse:counted(it) ? correctOf(it) : "", type_erreur:(!isRight(k) && it.type_erreur) || "", orthographe:(counted(it) && isRight(k) && typoOf(it, st.ans[k])) || "", indices:st.hints[k] || 0 }; }),
ecrits:items.map(function(it, k){ return it.format === "ecrit" ? { consigne:it.consigne || it.q || "", texte:String(st.ans[k] || "") } : null; }).filter(Boolean),
aides:sc.tOn ? LLTR.report() : null,
cours_carnet:(mode === "pratique" && spec.explications) ? coursCarnet(spec, s, stamp().date_locale) : undefined };
}
function itemHTML(k, showFeedback){
var it = items[k], a = st.ans[k], h = "", locked = st.submitted || (showFeedback && st.checked[k]);
var qid = "ll-q-" + k;
h += '<div class="ll-card" role="group" aria-labelledby="' + qid + '">';
if (it.section) h += '<div class="ll-mut">' + esc(it.section) + '</div>';
if (it.consigne && it.q) h += '<p class="ll-mut">' + esc(it.consigne) + '</p>';
if (it.format === "ecoute"){
h += player("i" + k, st);
if (st.submitted && it.transcript) h += '<details class="ll-more"><summary>Transcription</summary><p>' + sc.t(it.transcript) + '</p></details>';
}
h += '<p id="' + qid + '"><strong>' + esc(L.question) + ' ' + (k + 1) + '.</strong> ' + (it.q ? sc.t(it.q) : esc(it.consigne || "")) + '</p>';
if (it.format === "qcm" || it.format === "ecoute"){
h += '<div role="radiogroup" aria-labelledby="' + qid + '">';
(it.choix || []).forEach(function(c, j){
var cls = "ll-opt" + (a === j ? " sel" : ""); if (st.submitted || (showFeedback && st.checked[k])){ if (j === it.bonne) cls += " good"; else if (a === j) cls += " bad"; }
h += '<button type="button" role="radio" class="' + cls + '" id="ll-a-' + k + '-' + j + '" data-pick="' + k + ':' + j + '" aria-checked="' + (a === j) + '"' + (locked ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(c) + '</button>';
});
if (mode === "placement") h += '<button type="button" role="radio" class="ll-opt idk' + (a === "__idk__" ? " sel" : "") + '" id="ll-a-' + k + '-idk" data-pick="' + k + ':idk" aria-checked="' + (a === "__idk__") + '"' + (locked ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(L.jeSaisPas) + '</button>';
h += '</div>';
} else if (it.format === "trou"){
h += '<label class="ll-sr" for="ll-in-' + k + '">' + esc(L.taReponse) + '</label><input type="text" id="ll-in-' + k + '" data-in="' + k + '" value="' + esc(a === "__idk__" ? "" : (a || "")) + '"' + (locked ? ' readonly' : '') + ' autocomplete="off" placeholder="' + esc(L.trouPh) + '" aria-describedby="ll-th-' + k + '" lang="' + esc(spec.code || "") + '"><div class="ll-mut" id="ll-th-' + k + '" style="font-size:.85em;margin-top:.25rem">' + esc(L.trouAide) + '</div>';
if (mode === "placement") h += '<button type="button" class="ll-opt idk' + (a === "__idk__" ? " sel" : "") + '" id="ll-a-' + k + '-idk" data-pick="' + k + ':idk" aria-pressed="' + (a === "__idk__") + '">' + esc(L.jeSaisPas) + '</button>';
} else if (it.format === "ordre"){
var used = a || [];
h += '<p class="ll-mut">' + esc(L.ordreAide) + '</p><div class="ll-panel" aria-live="polite" lang="' + esc(spec.code || "") + '">' + (used.length ? esc(used.map(function(j){ return it.mots[j]; }).join(" ")) : "…") + '</div><div>';
(it.mots || []).forEach(function(w, j){ var u = used.indexOf(j) >= 0;
h += '<button type="button" class="ll-word ll-chip' + (u ? ' sel' : '') + '" id="ll-w-' + k + '-' + j + '" data-word="' + k + ':' + j + '" aria-pressed="' + u + '"' + ((u || locked) ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(w) + '</button>'; });
h += '</div>' + (locked ? '' : '<div class="ll-row"><button type="button" id="ll-clr-' + k + '" data-clear="' + k + '">' + esc(L.effacer) + '</button></div>');
} else if (it.format === "assoc"){
var m = a || {}, sel = st.assoc[k];
var right = (it.melange || it.paires.map(function(p, j){ return j; }));
h += '<p class="ll-mut">' + esc(L.assocAide) + '</p><div class="ll-kv"><div>';
it.paires.forEach(function(p, j){ var done = m[j] !== undefined;
h += '<button type="button" class="ll-opt' + (sel === j ? ' sel' : '') + '" id="ll-l-' + k + '-' + j + '" data-left="' + k + ':' + j + '" aria-pressed="' + (sel === j) + '"' + (locked ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(p[0]) + (done ? ' → ' + esc(it.paires[m[j]][1]) : '') + '</button>'; });
h += '</div><div>';
right.forEach(function(j){ var taken = Object.keys(m).some(function(x){ return m[x] === j; });
h += '<button type="button" class="ll-opt' + (taken ? ' sel' : '') + '" id="ll-r-' + k + '-' + j + '" data-right="' + k + ':' + j + '"' + (locked ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(it.paires[j][1]) + '</button>'; });
h += '</div></div>' + (locked ? '' : '<div class="ll-row"><button type="button" id="ll-aclr-' + k + '" data-aclear="' + k + '">' + esc(L.effacer) + '</button></div>');
} else if (it.format === "ecrit"){
var n = String(a || "").trim() ? String(a).trim().split(/\s+/).length : 0;
h += '<label class="ll-sr" for="ll-in-' + k + '">' + esc(L.taReponse) + '</label><textarea id="ll-in-' + k + '" data-in="' + k + '" placeholder="' + esc(L.ecritPh) + '"' + (locked ? ' readonly' : '') + ' lang="' + esc(spec.code || "") + '">' + esc(a || "") + '</textarea><div class="ll-mut">' + n + ' ' + esc(L.mots) + (it.min_mots ? ' / ' + it.min_mots : '') + '</div>';
}
if (!isTest && !locked && it.indices && it.indices.length){
var used2 = st.hints[k] || 0;
for (var x = 0; x < used2; x++) h += '<div class="ll-panel">' + esc(it.indices[x]) + '</div>';
if (used2 < it.indices.length) h += '<div class="ll-row"><button type="button" id="ll-h-' + k + '" data-hint="' + k + '">' + esc(L.indice) + ' (' + (used2 + 1) + '/' + it.indices.length + ')</button></div>';
}
if (st.errK === k && st.err) h += '<div class="ll-err" role="alert">' + esc(st.err) + '</div>';
if ((showFeedback && st.checked[k]) || st.submitted){ h += feedbackHTML(k); }
return h + '</div>';
}
function feedbackHTML(k){
var it = items[k], h = "";
if (it.format === "ecrit"){ return '<div class="ll-panel">' + esc(L.ecritEnvoye) + '</div>'; }
if (!counted(it)) return '<div class="ll-mut">' + esc(L.audioIndispo) + '</div>';
var r = isRight(k);
h += '<div class="ll-panel ' + (r ? 'll-good' : 'll-bad') + '"><strong>' + esc(r ? L.correct : L.incorrect) + '</strong>';
var ty = r ? typoOf(it, st.ans[k]) : ""; if (ty) h += '<div>' + esc(L.orthographe.replace("{x}", ty)) + '</div>';
if (!r){ h += '<div>' + esc(L.taReponse) + ' : ' + esc(userText(k) || "—") + '</div><div>' + esc(L.bonneReponse) + ' : ' + sc.t([correctOf(it), it.trad_reponse || ""]) + '</div>'; }
if (it.expl) h += '<p>' + esc(it.expl) + '</p>';
(it.exemples || []).forEach(function(p){ h += '<div>' + sc.t(p) + '<div class="ll-tr">' + esc(p[1] || "") + '</div></div>'; });
h += '</div>';
if (it.rappel && (!r || st.hints[k])) h += sc.recall("q" + k, it.rappel);
if (st.submitted || st.checked[k]) h += askBox(st, "q" + k);
return h;
}
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc((spec.titre || "") + " — " + (st.submitted ? L.resultat : L.question + " " + (st.i + 1) + " " + L.sur + " " + N)) + '</p>';
if (spec.titre) h += '<h2>' + esc(spec.titre) + '</h2>';
if (st.submitted) return h + resultsHTML();
h += sc.toolbar();
if (st.review) return h + reviewHTML();
var done = items.filter(function(it, k){ return isAnswered(k); }).length;
h += '<div class="ll-between"><span class="ll-mut">' + esc(L.question) + ' ' + (st.i + 1) + ' / ' + N + '</span><span class="ll-mut">' + done + ' / ' + N + '</span></div>';
h += '<div class="ll-bar" aria-hidden="true"><i style="width:' + Math.round(done * 100 / Math.max(1, N)) + '%"></i></div>';
if (isTest) h += gridHTML();
h += itemHTML(st.i, st.feedback === "immediat" && !isTest);
h += '<div class="ll-row">';
h += '<button type="button" id="ll-prev" data-nav="-1"' + (st.i === 0 ? ' aria-disabled="true" data-dbg-silent' : '') + '>' + esc(L.precedent) + '</button>';
if (!isTest && st.feedback === "immediat" && !st.checked[st.i] && items[st.i].format !== "ecrit") h += '<button type="button" class="pri" id="ll-check" data-check="1">' + esc(L.valider) + '</button>';
else if (st.i < N - 1) h += '<button type="button" class="pri" id="ll-next" data-nav="1">' + esc(L.suivant) + '</button>';
else h += '<button type="button" class="pri" id="ll-review" data-review="1">' + esc(isTest ? L.revue : L.terminer) + '</button>';
return h + '</div>';
}); }
function gridHTML(){
var h = '<div class="ll-grid" role="navigation" aria-label="Questions">';
items.forEach(function(it, k){ var cls = (isAnswered(k) ? (st.ans[k] === "__idk__" ? "idk" : "done") : "") + (k === st.i ? " cur" : "");
h += '<button type="button" class="' + cls + '" id="ll-g-' + k + '" data-go="' + k + '" aria-label="' + esc(L.question + " " + (k + 1) + " : " + (isAnswered(k) ? L.repondu : L.nonRepondu)) + '"' + (k === st.i ? ' aria-current="true" data-dbg-silent' : '') + '>' + (k + 1) + '</button>'; });
return h + '</div>';
}
function reviewHTML(){
var missing = items.map(function(it, k){ return isAnswered(k) ? null : k; }).filter(function(x){ return x !== null; });
var h = '<h3>' + esc(L.revue) + '</h3>' + gridHTML();
if (missing.length) h += '<div class="ll-err" role="alert">' + esc(L.nonRepondu) + ' : ' + missing.map(function(k){ return k + 1; }).join(", ") + '</div>';
if (st.err) h += '<div class="ll-err" role="alert">' + esc(st.err) + '</div>';
if (st.confirm) h += '<div class="ll-panel" role="group"><p>' + esc(L.confirmTxt) + '</p><div class="ll-row"><button type="button" class="pri" id="ll-confirm" data-submit="2">' + esc(L.confirmer) + '</button><button type="button" id="ll-cancel" data-submit="0">' + esc(L.annuler) + '</button></div></div>';
else h += '<div class="ll-row"><button type="button" id="ll-back" data-goback="1">' + esc(L.precedent) + '</button><button type="button" class="pri" id="ll-submit" data-submit="1">' + esc(isTest ? L.soumettre : L.terminer) + '</button></div>';
return h;
}
function resultsHTML(){
var s = score(), h = sc.toolbar();
h += '<div class="ll-kv"><div class="ll-metric"><span class="ll-mut">' + esc(L.resultat) + '</span><b>' + s.ok + ' / ' + s.total + ' (' + s.pct + ' %)</b></div>';
h += '<div class="ll-metric"><span class="ll-mut">' + esc(L.indicesUtilises) + '</span><b>' + Object.keys(st.hints).length + '</b></div></div>';
var fs = Object.keys(s.par_format); if (fs.length > 1){ h += '<p class="ll-mut">' + esc(L.parFormat) + ' : ' + fs.map(function(f){ return esc(f) + ' ' + s.par_format[f].ok + '/' + s.par_format[f].total; }).join(" · ") + '</p>'; }
h += askBox(st, "ecran");
h += '<h3>' + esc(L.correction) + '</h3>';
items.forEach(function(it, k){ h += itemHTML(k, true); });
return h + endButtons(st, suite);
}
var suite = spec.suite || defaultSuite();
function defaultSuite(){
if (mode === "pratique") return [{ label:L.terminer + " — " + L.lecon, action:{ action:"terminer_lecon", cible:spec.cible || "" }, primaire:true, sauvegarde:true }];
if (mode === "controle") return [{ label:L.continuer, action:{ action:"apres_controle", cible:spec.cible || "" }, primaire:true }];
if (mode === "placement") return [{ label:L.resultat, action:{ action:"resultats_placement" }, primaire:true }];
if (mode === "libre") return [{ label:L.pratiqueLibre, action:{ action:"ouvrir", cible:"pratique_libre" }, primaire:true }, { label:L.reviser, action:{ action:"ouvrir", cible:"revisions" } }, { label:L.apprendre, action:{ action:"ouvrir", cible:"parcours" } }];
return [{ label:L.terminer, action:{ action:"fin_revisions" }, primaire:true }];
}
sc.render = render;
askEvents(sc, st, function(key){
if (key === "ecran") return { ecran:"quiz-" + mode, titre:spec.titre || "" };
var k = +key.slice(1), it = items[k];
var c = { ecran:"quiz-" + mode, item:k + 1, question_item:String(it.q || it.consigne || "").replace(/\|/g, ""), reponse_utilisateur:userText(k), notion:it.notion || "" };
if (st.submitted || st.checked[k]) c.bonne_reponse = correctOf(it); else c.non_repondu = true;
return c;
});
audioEvents(sc, st, function(id){ var it = items[+id.slice(1)]; return it.dialogue ? it.dialogue.map(function(d, j){ return { texte:d.texte, voix:d.voix != null ? d.voix : j % 2 }; }) : (it.audio || ""); });
endEvents(sc, st, report, suite);
root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("button"); if (!b || b.getAttribute("aria-disabled") === "true") return;
var k = st.i, it = items[k], locked = st.submitted || (st.feedback === "immediat" && st.checked[k]);
if (b.hasAttribute("data-pick") && !locked){ var p = b.getAttribute("data-pick").split(":"); st.ans[+p[0]] = p[1] === "idk" ? "__idk__" : +p[1]; st.err = ""; render(); return; }
if (b.hasAttribute("data-word") && !locked){ var w = b.getAttribute("data-word").split(":").map(Number); var arr = (st.ans[w[0]] || []).slice(); if (arr.indexOf(w[1]) < 0) arr.push(w[1]); st.ans[w[0]] = arr; st.err = ""; render(); return; }
if (b.hasAttribute("data-clear") && !locked){ delete st.ans[+b.getAttribute("data-clear")]; render(); return; }
if (b.hasAttribute("data-left") && !locked){ var l = b.getAttribute("data-left").split(":").map(Number); st.assoc[l[0]] = st.assoc[l[0]] === l[1] ? undefined : l[1]; render(); return; }
if (b.hasAttribute("data-right") && !locked){ var r = b.getAttribute("data-right").split(":").map(Number), left = st.assoc[r[0]];
if (left === undefined){ st.err = L.assocAide; st.errK = r[0]; render(); return; }
var m = {}; Object.keys(st.ans[r[0]] || {}).forEach(function(x){ if ((st.ans[r[0]])[x] !== r[1]) m[x] = st.ans[r[0]][x]; }); m[left] = r[1]; st.ans[r[0]] = m; st.assoc[r[0]] = undefined; st.err = ""; render(); return; }
if (b.hasAttribute("data-aclear") && !locked){ delete st.ans[+b.getAttribute("data-aclear")]; st.assoc[+b.getAttribute("data-aclear")] = undefined; render(); return; }
if (b.hasAttribute("data-hint")){ var hk = +b.getAttribute("data-hint"); st.hints[hk] = (st.hints[hk] || 0) + 1; render(); return; }
if (b.hasAttribute("data-check")){ if (!isAnswered(k)){ st.err = L.reponseVide; st.errK = k; render(); return; } st.checked[k] = true; st.err = ""; render(); return; }
if (b.hasAttribute("data-nav")){ var d = +b.getAttribute("data-nav");
if (d > 0 && !isTest && !isAnswered(k)){ st.err = L.reponseVide; st.errK = k; render(); return; }
st.i = Math.max(0, Math.min(N - 1, st.i + d)); st.err = ""; render(); var f = document.getElementById(d > 0 ? "ll-next" : "ll-prev"); if (f) f.focus(); return; }
if (b.hasAttribute("data-go")){ st.i = +b.getAttribute("data-go"); st.review = false; st.err = ""; render(); return; }
if (b.hasAttribute("data-review")){ if (!isTest && !isAnswered(k)){ st.err = L.reponseVide; st.errK = k; render(); return; } st.review = true; st.err = ""; render(); return; }
if (b.hasAttribute("data-goback")){ st.review = false; st.confirm = false; render(); return; }
if (b.hasAttribute("data-submit")){ var v = b.getAttribute("data-submit");
if (v === "0"){ st.confirm = false; render(); return; }
var all = items.every(function(x, j){ return isAnswered(j); });
if (!all){ st.err = L.manque; render(); return; }
if (v === "1"){ st.confirm = true; st.err = ""; render(); var c = document.getElementById("ll-confirm"); if (c) c.focus(); return; }
st.submitted = true; st.review = false; st.confirm = false; AUDIO.stop(); sc.setTest(false); render(); window.scrollTo && window.scrollTo(0, 0); return; }
});
root.addEventListener("input", function(ev){ var k = ev.target.getAttribute && ev.target.getAttribute("data-in"); if (k === null || k === undefined || st.submitted) return;
st.ans[+k] = ev.target.value; if (st.err){ st.err = ""; var e = root.querySelector(".ll-err"); if (e) e.remove(); }
var c = ev.target.parentNode.querySelector(".ll-mut:last-child"); if (items[+k].format === "ecrit" && c){ var n = ev.target.value.trim() ? ev.target.value.trim().split(/\s+/).length : 0; c.textContent = n + " " + L.mots + (items[+k].min_mots ? " / " + items[+k].min_mots : ""); } });
render();
return { report:report, state:st };
}
function lecon(root, spec){
var st = { tab:"intro", checks:{}, ask:{}, audio:{}, niveau:spec.niveau };
var sc = new Screen(root, spec, "lecon", false);
sc.snapshot = function(){ return { etape:st.tab }; };
var tabs = [["intro", L.intro], ["explications", L.explications], ["exemples", L.exemples], ["erreurs", L.erreurs], ["resume", L.resume]];
function exList(list){ return (list && list.length) ? '<ul class="ll-ex">' + list.map(function(p){ return '<li>' + sc.t(p) + '<div class="ll-tr">' + esc(p[1] || "") + (p[2] ? ' — ' + esc(p[2]) : '') + '</div></li>'; }).join("") + '</ul>' : ""; }
function checkHTML(id, c){
if (!c) return ""; var s = st.checks[id] || {};
var h = '<div class="ll-panel" role="group" aria-labelledby="ll-ck-' + id + '"><p id="ll-ck-' + id + '"><strong>' + esc(L.verifier) + ' :</strong> ' + sc.t(c.q) + '</p>';
(c.choix || []).forEach(function(ch, j){ var cls = "ll-opt" + (s.a === j ? " sel" : "") + (s.done ? (j === c.bonne ? " good" : (s.a === j ? " bad" : "")) : "");
h += '<button type="button" role="radio" class="' + cls + '" id="ll-ck-' + id + '-' + j + '" data-ck="' + id + ':' + j + '" aria-checked="' + (s.a === j) + '">' + esc(ch) + '</button>'; });
if (s.done) h += '<p class="' + (s.a === c.bonne ? 'll-ok' : 'll-err') + '">' + esc(s.a === c.bonne ? L.bravo : L.pasTout) + ' ' + esc(c.expl || "") + '</p>';
return h + '</div>';
}
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc(L.lecon + " : " + (spec.titre || "")) + '</p><h2>' + esc(spec.titre || "") + '</h2>' + sc.toolbar();
h += '<div class="ll-tabs" role="tablist">' + tabs.map(function(t){ return '<button type="button" role="tab" id="ll-tab-' + t[0] + '" data-tab="' + t[0] + '" aria-selected="' + (st.tab === t[0]) + '"' + (st.tab === t[0] ? ' data-dbg-silent' : '') + '>' + esc(t[1]) + '</button>'; }).join("") + '</div>';
if (st.tab === "intro"){
if (spec.objectifs) h += '<h3>' + esc(L.objectifs) + '</h3><ul>' + spec.objectifs.map(function(o){ return '<li>' + esc(o) + '</li>'; }).join("") + '</ul>';
h += '<p class="ll-mut">' + [spec.duree ? L.duree + " : " + spec.duree : "", spec.competences ? L.competences + " : " + spec.competences.join(", ") : ""].filter(Boolean).map(esc).join(" · ") + '</p>';
if (spec.pourquoi) h += '<h3>' + esc(L.pourquoi) + '</h3><p>' + esc(spec.pourquoi) + '</p>';
} else if (st.tab === "explications"){
(spec.explications || []).forEach(function(x, i){
h += '<div class="ll-card"><h3>' + esc(x.titre || "") + '</h3>';
[[L.quoi, x.quoi], [L.quand, x.quand]].forEach(function(p){ if (p[1]) h += '<p><strong>' + esc(p[0]) + ' :</strong> ' + esc(p[1]) + '</p>'; });
if (x.construction){ h += '<p><strong>' + esc(L.construction) + ' :</strong></p><ul>'; [[L.affirmatif, x.construction.aff], [L.negatif, x.construction.neg], [L.interrogatif, x.construction.q]].forEach(function(p){ if (p[1]) h += '<li>' + esc(p[0]) + ' : ' + sc.t(p[1]) + '</li>'; }); if (x.construction.exceptions) h += '<li>' + esc(x.construction.exceptions) + '</li>'; h += '</ul>'; }
[[L.logique, x.pourquoi], [L.comparaison, x.comparaison], [L.contraste, x.contraste], [L.prononciation, x.prononciation]].forEach(function(p){ if (p[1]) h += '<p><strong>' + esc(p[0]) + ' :</strong> ' + esc(p[1]) + '</p>'; });
h += exList(x.ex);
if (x.plus) h += '<details class="ll-more"><summary>' + esc(L.enSavoirPlus) + '</summary><p>' + esc(x.plus) + '</p>' + exList(x.plus_ex) + '</details>';
h += checkHTML("e" + i, x.check) + '</div>';
});
} else if (st.tab === "exemples"){
h += exList(spec.exemples);
if (spec.dialogue){ h += player("dlg", st); h += '<ul class="ll-ex">' + spec.dialogue.map(function(d){ return '<li><strong>' + esc(d.qui || "") + ' :</strong> ' + sc.t([d.texte, d.trad]) + '<div class="ll-tr">' + esc(d.trad || "") + '</div></li>'; }).join("") + '</ul>'; }
} else if (st.tab === "erreurs"){
(spec.erreurs || []).forEach(function(e){ h += '<div class="ll-card"><p class="ll-err">✗ ' + esc(L.faux) + ' : ' + esc(e.faux) + '</p><p class="ll-ok">✓ ' + esc(L.juste) + ' : ' + sc.t([e.juste, e.trad || ""]) + '</p><p>' + esc(e.pourquoi || "") + '</p></div>'; });
} else {
var r = spec.resume || {};
if (r.regles) h += '<h3>' + esc(L.regles) + '</h3><ul>' + r.regles.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
if (r.vocab) h += '<h3>' + esc(L.vocabulaire) + '</h3>' + exList(r.vocab);
if (r.points) h += '<h3>' + esc(L.points) + '</h3><ul>' + r.points.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
}
h += askBox(st, "lecon-" + st.tab);
var idx = tabs.map(function(t){ return t[0]; }).indexOf(st.tab);
h += '<div class="ll-row">';
if (idx > 0) h += '<button type="button" id="ll-lprev" data-tab="' + tabs[idx - 1][0] + '">' + esc(L.precedent) + '</button>';
if (idx < tabs.length - 1) h += '<button type="button" class="pri" id="ll-lnext" data-tab="' + tabs[idx + 1][0] + '">' + esc(L.continuer) + '</button>';
else if (spec.pratique) h += '<button type="button" class="pri" id="ll-practice" data-practice="1">' + esc(L.commencerPratique) + '</button>';
return h + '</div>';
}); }
sc.render = render;
askEvents(sc, st, function(key){ return { ecran:"lecon", etape:st.tab, titre:spec.titre || "", cible:spec.cible || "" }; });
audioEvents(sc, st, function(){ return (spec.dialogue || []).map(function(d, j){ return { texte:d.texte, voix:d.voix != null ? d.voix : j % 2 }; }); });
root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("button"); if (!b) return;
if (b.hasAttribute("data-tab")){ st.tab = b.getAttribute("data-tab"); AUDIO.stop(); render(); var t = document.getElementById("ll-tab-" + st.tab); if (t) t.focus(); return; }
if (b.hasAttribute("data-ck")){ var p = b.getAttribute("data-ck").split(":"); var s = st.checks[p[0]] || (st.checks[p[0]] = {}); if (s.done) return; s.a = +p[1]; s.done = true; render(); return; }
if (b.hasAttribute("data-practice")){
AUDIO.stop(); var q = {}; Object.keys(spec).forEach(function(k){ q[k] = spec[k]; }); var pr = spec.pratique;
Object.keys(pr).forEach(function(k){ q[k] = pr[k]; }); q.ecran = "quiz"; q.mode = "pratique"; q.titre = (pr.titre || (L.pratique + " — " + (spec.titre || ""))); q.cible = spec.cible || "";
root.innerHTML = ""; var fresh = root.cloneNode(false); root.parentNode.replaceChild(fresh, root); quiz(fresh, q); window.scrollTo && window.scrollTo(0, 0);
}
});
root.addEventListener("keydown", function(ev){ var t = ev.target; if (!t.getAttribute || t.getAttribute("role") !== "tab" || !/^Arrow(Left|Right)$/.test(ev.key)) return;
var ids = tabs.map(function(x){ return x[0]; }), i = ids.indexOf(st.tab); i = (i + (ev.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length; st.tab = ids[i]; render(); var b = document.getElementById("ll-tab-" + st.tab); if (b) b.focus(); ev.preventDefault(); });
render();
}
function tableau(root, spec){
var st = { panel:null, sent:"", ask:{} };
var sc = new Screen(root, spec, "tableau", false);
var P = typeof DAILY !== "undefined" ? DAILY.plan(spec.H || {}) : { etape:"lecon", lecon:"disponible", controle:"aucun", revisions:"aucune_due" };
sc.snapshot = function(){ return { plan:P }; };
var target = { revisions:"revisions", controle:"controle", revision_ciblee:"revision_ciblee", lecon:"lecon", pratique_libre:"pratique_libre" };
function etapeLabel(e){ return { revisions:L.faireRevisions, controle:L.passerControle, revision_ciblee:L.reviserPuisRepasser, lecon:L.nouvelleLecon, pratique_libre:L.pratiqueLibre }[e] || L.continuer; }
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc(L.programme) + '</p><h2>' + esc(spec.langue || "") + '</h2>';
if (spec.niveaux){ h += '<div class="ll-kv">' + Object.keys(spec.niveaux).map(function(k){ return '<div class="ll-metric"><span class="ll-mut">' + esc(k) + '</span><b>' + esc(spec.niveaux[k] || L.nonEvalue) + '</b></div>'; }).join("") + '</div>'; }
(spec.evaluations || []).forEach(function(e, j){
h += '<div class="ll-card" role="status" style="border-color:var(--acc);background:var(--acc-t,rgba(47,111,237,.08))"><div><strong>' + esc(e.titre || "") + '</strong></div>' + (e.detail ? '<div class="ll-mut">' + esc(e.detail) + '</div>' : '') +
'<div class="ll-row"><button type="button" class="pri" id="ll-ev-' + j + '" data-go="' + esc(e.cible || "evaluer") + '" data-ev="' + j + '">' + esc(e.bouton || L.lancerTest) + ' ↗</button></div></div>'; });
h += '<h3>' + esc(L.programme) + '</h3><div class="ll-card">';
var revTxt = { a_faire:L.aFaire, faites:L.faites, aucune_due:L.aucuneDue }[P.revisions] + (spec.H && spec.H.revisions_dues && P.revisions === "a_faire" ? " (" + spec.H.revisions_dues + ")" : "");
var ctrlTxt = { aucun:L.aucun, demain:L.demain, a_faire:L.aFaire, a_repasser:L.aRepasser, a_repasser_demain:L.aRepasser + " " + L.demain }[P.controle] + (P.lecon_a_controler || P.lecon_a_retravailler ? " — " + (P.lecon_a_controler || P.lecon_a_retravailler) : "");
var lecTxt = P.lecon === "disponible" ? (spec.prochaine ? spec.prochaine : L.aFaire) : (P.lecon === "alerte_deja_faite" ? L.faites : L.aFaire);
[[L.revisions, revTxt, P.revisions === "faites" ? "done" : (P.etape === "revisions" ? "now" : "")], [L.controle, ctrlTxt, P.etape === "controle" || P.etape === "revision_ciblee" ? "now" : (P.controle === "aucun" ? "done" : "")], [L.nouvelleLecon, lecTxt, P.etape === "lecon" ? "now" : (P.lecon === "alerte_deja_faite" ? "done" : "")]].forEach(function(r){
h += '<div class="ll-step"><span class="ll-dot ' + r[2] + '" aria-hidden="true"></span><span><strong>' + esc(r[0]) + '</strong> · <span class="ll-mut">' + esc(r[1]) + '</span></span></div>'; });
h += '<div class="ll-row"><button type="button" class="pri" id="ll-main" data-go="' + esc(P.etape) + '">' + esc(etapeLabel(P.etape)) + ' ↗</button>';
if (P.etape !== "lecon") h += '<button type="button" id="ll-lesson" data-lesson="1">' + esc(L.nouvelleLecon) + '</button>';
h += '</div>';
if (st.panel){
var msg = st.panel === "alerte_deja_faite" ? L.dejaFaite : fmt(st.panel === "alerte_controle_a_faire" ? L.controleAFaire : L.controleARepasser, P.lecon_a_controler || P.lecon_a_retravailler || "");
var alt = st.panel === "alerte_deja_faite" ? ["pratique_libre", L.pratiqueLibre] : (st.panel === "alerte_controle_a_faire" ? ["controle", L.passerControle] : (P.controle === "a_repasser_demain" ? ["pratique_libre", L.pratiqueLibre] : ["revision_ciblee", L.reviserPuisRepasser]));
h += '<div class="ll-panel" role="alert"><p>' + esc(msg) + '</p><div class="ll-row"><button type="button" class="pri" id="ll-alt" data-go="' + alt[0] + '">' + esc(alt[1]) + ' ↗</button><button type="button" id="ll-force" data-force="1">' + esc(L.continuerQuandMeme) + ' ↗</button></div></div>';
}
h += '</div>';
if (spec.faiblesses && spec.faiblesses.length){
h += '<h3>' + esc(L.aRetravailler) + '</h3>';
spec.faiblesses.slice(0, 3).forEach(function(f){ h += '<div class="ll-card ll-between"><span>' + esc(f.notion) + (f.erreurs ? ' <span class="ll-mut">· ' + esc(f.erreurs) + '</span>' : '') + '</span>' + (spec.biblio ? '<a href="' + esc(spec.biblio) + '" target="_blank" rel="noopener">' + esc(L.relire) + '</a>' : '') + '</div>'; });
}
h += '<div class="ll-nav" role="navigation">' + [["apprendre", L.apprendre], ["pratique_libre", L.pratiqueLibre], ["revisions", L.reviser], ["vie_reelle", L.vieReelle], ["evaluer", L.evaluer2], ["progression", L.progression], ["reglages", L.reglages]].map(function(n){ return '<button type="button" id="ll-nav-' + n[0] + '" data-go="' + n[0] + '">' + esc(n[1]) + ' ↗</button>'; }).join("") +
(spec.biblio ? '<a href="' + esc(spec.biblio) + '" target="_blank" rel="noopener">' + esc(L.mesCours) + '</a>' : '') + '</div>';
if (st.sent) h += '<div class="ll-ok" role="status">' + esc(st.sent) + '</div>';
return h;
}); }
sc.render = render;
root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("button"); if (!b) return;
if (b.hasAttribute("data-lesson")){ if (P.lecon === "disponible"){ send({ action:"ouvrir", cible:"lecon", programme:P, horodatage:stamp() }); st.sent = L.envoye; } else st.panel = P.lecon; render(); var a = document.getElementById("ll-alt"); if (a) a.focus(); return; }
if (b.hasAttribute("data-force")){ send({ action:"ouvrir", cible:"lecon", continuer_quand_meme:true, raison:st.panel, programme:P, horodatage:stamp() }); st.panel = null; st.sent = L.envoye; render(); return; }
if (b.hasAttribute("data-go")){ var g = b.getAttribute("data-go");
if (g === "lecon" && P.lecon !== "disponible"){ st.panel = P.lecon; render(); return; }
var ev = b.hasAttribute("data-ev") ? (spec.evaluations || [])[+b.getAttribute("data-ev")] : null, m = { action:"ouvrir", cible:g, programme:P, horodatage:stamp() };
if (ev){ m.evaluation = { cible:ev.cible, competence:ev.competence || null, niveau_vise:ev.niveau_vise || null }; }
send(m); st.sent = L.envoye; render(); }
});
render();
}
function reglages(root, spec){
var v = {}; (spec.reglages || []).forEach(function(r){ v[r.id] = r.valeur; });
var st = { v:v, sent:false, voix:spec.voix || "", diag:null, ask:{} };
var sc = new Screen(root, spec, "reglages", false);
sc.snapshot = function(){ return { valeurs:st.v }; };
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc(L.reglages) + '</p><h2>' + esc(L.reglages) + '</h2>';
(spec.reglages || []).forEach(function(r){
h += '<div class="ll-card"><div id="ll-rl-' + esc(r.id) + '"><strong>' + esc(r.label) + '</strong></div>' + (r.aide ? '<div class="ll-mut">' + esc(r.aide) + '</div>' : '') + '<div class="ll-row" role="radiogroup" aria-labelledby="ll-rl-' + esc(r.id) + '">';
(r.options || []).forEach(function(o, j){ var on = String(st.v[r.id]) === String(o.valeur);
h += '<button type="button" role="radio" class="ll-chip' + (on ? ' sel' : '') + '" id="ll-ro-' + esc(r.id) + '-' + j + '" data-set="' + esc(r.id) + '" data-val="' + j + '" aria-checked="' + on + '"' + (on ? ' data-dbg-silent' : '') + '>' + esc(o.label) + '</button>'; });
h += '</div></div>';
});
h += '<div class="ll-card"><label for="ll-voice"><strong>' + esc(L.voix) + '</strong></label>';
var vs = AUDIO.voices(spec.code || "en-US");
if (!AUDIO.supported() || !vs.length) h += '<div class="ll-err">' + esc(L.aucuneVoix) + '</div>';
else { h += '<select id="ll-voice"><option value="">' + esc(L.voixAuto) + '</option>' + vs.map(function(x){ return '<option' + (x.name === st.voix ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join("") + '</select>';
h += '<div class="ll-row"><button type="button" id="ll-tvoice" data-tvoice="1" data-dbg-silent>' + esc(L.testerVoix) + '</button></div>'; }
h += '</div><div class="ll-row"><button type="button" class="pri" id="ll-saveset" data-saveset="1">' + esc(L.enregistrer) + ' ↗</button><button type="button" id="ll-diag" data-diag="1">' + esc(L.testerApp) + '</button></div>';
if (st.sent) h += '<div class="ll-ok" role="status">' + esc(L.enregistrementEnvoye) + '</div>';
if (st.diag){ h += '<div class="ll-card" role="status">' + st.diag.map(function(d){ return '<div class="' + (d.ok ? 'll-ok' : 'll-err') + '">' + (d.ok ? '✓ ' : '✗ ') + esc(d.detail) + ' <span class="ll-mut">(' + esc(d.type === "ecran" ? L.ecranOk : L.appareil) + ')</span></div>'; }).join("") + '</div>'; }
return h + '<div class="ll-row"><button type="button" id="ll-dash" data-home="1">' + esc(L.retour) + ' ↗</button></div>';
}); }
sc.render = render;
AUDIO.ready().then(function(){ render(); });
root.addEventListener("change", function(ev){ if (ev.target.id === "ll-voice"){ st.voix = ev.target.value; st.sent = false; } });
root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("button"); if (!b) return;
if (b.hasAttribute("data-set")){ var r = (spec.reglages || []).filter(function(x){ return x.id === b.getAttribute("data-set"); })[0]; st.v[r.id] = r.options[+b.getAttribute("data-val")].valeur; st.sent = false; render(); return; }
if (b.hasAttribute("data-tvoice")){ var vs = AUDIO.voices(spec.code || "en-US"), chosen = vs.filter(function(x){ return x.name === st.voix; })[0];
if (chosen && "speechSynthesis" in window){ speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(spec.phraseTest || "Hello, this is a voice test."); u.voice = chosen; u.lang = chosen.lang; u.rate = AUDIO.rate(spec.niveau); speechSynthesis.speak(u); }
else AUDIO.play(spec.phraseTest || "Hello, this is a voice test.", { lang:spec.code || "en-US", level:spec.niveau }); return; }
if (b.hasAttribute("data-diag")){ st.diag = typeof LLDBG !== "undefined" ? LLDBG.selfTest() : [{ ok:false, type:"ecran", detail:"Composant de debug absent" }]; render(); return; }
if (b.hasAttribute("data-saveset")){ var o = {}; Object.keys(st.v).forEach(function(k){ o[k] = st.v[k]; }); if (st.voix) o.voix = st.voix; if (send({ action:"sauvegarder_reglages", reglages:o })) st.sent = true; render(); return; }
if (b.hasAttribute("data-home")) send({ action:"ouvrir_tableau_de_bord" });
});
render();
}
function pratiqueLibre(root, spec){
var st = { comp:"mix", duree:10, focus:"", texte:"", err:"", sent:false };
var sc = new Screen(root, spec, "pratique-libre", false);
sc.snapshot = function(){ return { competence:st.comp, duree:st.duree, focus:st.focus }; };
var CNOM = { mix:L.mixRecommande, grammaire:"Grammaire", vocabulaire:"Vocabulaire", lecture:"Lecture", ecoute:"Écoute", ecrit:"Écrit", oral:"Oral" };
function cid(x){ return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z_]/g, ""); }
var comps = (spec.competences && spec.competences.length ? spec.competences : ["mix", "grammaire", "vocabulaire", "lecture", "ecoute", "ecrit"]).map(function(c){
if (Array.isArray(c)) return [String(c[0]), String(c[1] != null ? c[1] : (CNOM[cid(c[0])] || c[0]))];
if (c && typeof c === "object"){ var i = c.id || c.valeur || c.value || c.label || c.nom; return [String(i), String(c.label || c.nom || CNOM[cid(i)] || i)]; }
var k = cid(c); return [k || String(c), CNOM[k] || (String(c).charAt(0).toUpperCase() + String(c).slice(1))];
}).filter(function(c){ return c[0]; });
if (!comps.some(function(c){ return cid(c[0]) === "mix"; })) comps.unshift(["mix", L.mixRecommande]);
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc(L.pratiqueLibre) + '</p><h2>' + esc(L.pratiqueLibre) + '</h2>';
h += '<div id="ll-pc-l"><strong>' + esc(L.competence) + '</strong></div><div class="ll-row" role="radiogroup" aria-labelledby="ll-pc-l">' + comps.map(function(c){ var on = st.comp === c[0];
return '<button type="button" role="radio" class="ll-chip' + (on ? ' sel' : '') + '" id="ll-pc-' + esc(c[0]) + '" data-comp="' + esc(c[0]) + '" aria-checked="' + on + '"' + (on ? ' data-dbg-silent' : '') + '>' + esc(c[1]) + '</button>'; }).join("") + '</div>';
h += '<div id="ll-pd-l" style="margin-top:.6rem"><strong>' + esc(L.dureeMin) + '</strong></div><div class="ll-row" role="radiogroup" aria-labelledby="ll-pd-l">' + [5, 10, 15, 20].map(function(d){ var on = st.duree === d;
return '<button type="button" role="radio" class="ll-chip' + (on ? ' sel' : '') + '" id="ll-pd-' + d + '" data-duree="' + d + '" aria-checked="' + on + '"' + (on ? ' data-dbg-silent' : '') + '>' + d + ' min</button>'; }).join("") + '</div>';
if (spec.focus && spec.focus.length){ h += '<div id="ll-pf-l" style="margin-top:.6rem"><strong>' + esc(L.focus) + '</strong></div><div class="ll-row" role="radiogroup" aria-labelledby="ll-pf-l">' + spec.focus.map(function(f, j){ var on = st.focus === f;
return '<button type="button" role="radio" class="ll-chip' + (on ? ' sel' : '') + '" id="ll-pf-' + j + '" data-focus="' + j + '" aria-checked="' + on + '">' + esc(f) + '</button>'; }).join("") + '</div>'; }
h += '<label for="ll-pt" style="display:block;margin-top:.6rem"><strong>' + esc(L.ceQueJeVeux) + '</strong></label><textarea id="ll-pt" placeholder="' + esc(L.ceQueJeVeuxPh) + '">' + esc(st.texte) + '</textarea>';
if (st.err) h += '<div class="ll-err" role="alert">' + esc(st.err) + '</div>';
h += '<div class="ll-row"><button type="button" class="pri" id="ll-pgo" data-pgo="1">' + esc(L.lancer) + ' ↗</button><button type="button" id="ll-dash" data-home="1">' + esc(L.retour) + ' ↗</button></div>';
if (st.sent) h += '<div class="ll-ok" role="status">' + esc(L.envoye) + '</div>';
return h;
}); }
sc.render = render;
root.addEventListener("input", function(ev){ if (ev.target.id === "ll-pt") st.texte = ev.target.value; });
root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("button"); if (!b) return;
if (b.hasAttribute("data-comp")){ st.comp = b.getAttribute("data-comp"); st.err = ""; render(); return; }
if (b.hasAttribute("data-duree")){ st.duree = +b.getAttribute("data-duree"); st.err = ""; render(); return; }
if (b.hasAttribute("data-focus")){ var f = spec.focus[+b.getAttribute("data-focus")]; st.focus = st.focus === f ? "" : f; render(); return; }
if (b.hasAttribute("data-pgo")){ if (!st.comp){ st.err = L.choisirComp; render(); return; } if (!st.duree){ st.err = L.choisirDuree; render(); return; }
if (send({ action:"generer_pratique_libre", competence:st.comp, duree_min:st.duree, focus:st.focus, ce_que_je_veux:st.texte.trim(), horodatage:stamp() })) st.sent = true; render(); return; }
if (b.hasAttribute("data-home")) send({ action:"ouvrir_tableau_de_bord" });
});
render();
}
function carte(root, spec){
var st = { ask:{}, save:false, evalSent:false, dashPanel:false };
var sc = new Screen(root, spec, "carte", false);
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc(spec.titre || "") + '</p>' + (spec.titre ? '<h2>' + esc(spec.titre) + '</h2>' : '') + sc.toolbar();
(spec.blocs || []).forEach(function(b){
if (b.texte) h += '<p>' + esc(b.texte) + '</p>';
if (b.titre) h += '<h3>' + esc(b.titre) + '</h3>';
if (b.phrases) h += '<ul class="ll-ex">' + b.phrases.map(function(p){ return '<li>' + sc.t(p) + '<div class="ll-tr">' + esc(p[1] || "") + '</div></li>'; }).join("") + '</ul>';
if (b.liste) h += '<ul>' + b.liste.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
if (b.competences) h += b.competences.map(function(c){ return '<div class="ll-card"><div class="ll-between"><strong>' + esc(c.nom) + '</strong><span>' + esc(c.avant ? c.avant + " → " : "") + '<strong>' + esc(c.niveau || L.nonEvalue) + '</strong></span></div><div class="ll-mut">' + esc([c.confiance, c.evolution].filter(Boolean).join(" · ")) + '</div>' + (c.preuve ? '<p>' + esc(c.preuve) + '</p>' : '') + '</div>'; }).join("");
if (b.metriques) h += '<div class="ll-kv">' + b.metriques.map(function(m){ return '<div class="ll-metric"><span class="ll-mut">' + esc(m[0]) + '</span><b>' + esc(m[1]) + '</b></div>'; }).join("") + '</div>';
});
if (spec.question !== false) h += askBox(st, "carte");
if (spec.fin) h += endButtons(st, spec.suite || []);
else if (spec.suite) h += '<div class="ll-row">' + spec.suite.map(function(s, i){ return '<button type="button" id="ll-suite-' + i + '" data-suite="' + i + '"' + (s.primaire ? ' class="pri"' : '') + '>' + esc(s.label) + ' ↗</button>'; }).join("") + '</div>';
return h;
}); }
sc.render = render;
askEvents(sc, st, function(){ return { ecran:"carte", titre:spec.titre || "" }; });
var rep = function(){ return spec.rapport || { ecran:"carte", titre:spec.titre || "", horodatage:stamp() }; };
endEvents(sc, st, rep, spec.suite || []);
render();
}
function lancement(root, spec){
var LANGS = spec.langues || ["Anglais","Espagnol","Allemand","Italien","Portugais","Néerlandais","Français","Russe","Arabe","Chinois (mandarin)","Japonais","Coréen","Turc","Polonais","Grec","Hindi","Suédois"];
var OTHER = "__autre__", NAT = spec.maternelleDefaut || "Français", S = spec.sessions || [];
var st = { panel:false, target:"", targetOther:"", native:LANGS.indexOf(NAT) >= 0 ? NAT : (NAT ? OTHER : ""), nativeOther:LANGS.indexOf(NAT) >= 0 ? "" : NAT, errors:{}, existing:null, sent:"" };
var sc = new Screen(root, { langue:"" }, "lancement", false);
sc.snapshot = function(){ return { panel:st.panel, target:st.target, native:st.native }; };
function nrm(x){ return String(x || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function val(sel, other){ return sel === OTHER ? String(other || "").trim() : sel; }
function find(l){ var n = nrm(l); for (var i = 0; i < S.length; i++) if (nrm(S[i].langue) === n) return S[i]; return null; }
function opts(sel){ return '<option value="">…</option>' + LANGS.map(function(l){ return '<option value="' + esc(l) + '"' + (sel === l ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join("") + '<option value="' + OTHER + '"' + (sel === OTHER ? ' selected' : '') + '>' + esc(L.autreLangue) + '</option>'; }
function render(){ sc.paint(function(){
var h = '<p class="ll-sr">' + esc(L.lancementTitre) + '</p><h2>' + esc(L.lancementTitre) + '</h2><p class="ll-mut">' + esc(L.lancementSous) + '</p>';
if (S.length) S.forEach(function(s, i){ h += '<div class="ll-card ll-between"><div><strong>' + esc(s.langue) + '</strong>' + (s.niveau ? ' <span class="ll-mut">· ' + esc(s.niveau) + '</span>' : '') +
'<div class="ll-mut">' + [s.position, s.derniere ? L.derniereActivite + " : " + s.derniere : ""].filter(Boolean).map(esc).join(" · ") + '</div></div>' +
'<button type="button" class="pri" id="ll-resume-' + i + '" data-resume="' + i + '">' + esc(fmt(L.reprendre, s.langue)) + ' ↗</button></div>'; });
else h += '<p class="ll-mut">' + esc(L.aucuneSession) + '</p>';
if (!st.panel) h += '<div class="ll-row"><button type="button" id="ll-new" data-open="1"' + (S.length ? '' : ' class="pri"') + '>' + esc(L.nouvelleSession) + '</button></div>';
else {
h += '<div class="ll-card" role="group" aria-labelledby="ll-new-t"><strong id="ll-new-t">' + esc(L.nouvelleSession) + '</strong>';
h += '<label for="ll-target" style="display:block;margin-top:.5rem">' + esc(L.langueCible) + '</label><select id="ll-target" data-f="target">' + opts(st.target) + '</select>';
if (st.target === OTHER) h += '<label for="ll-target-o" style="display:block;margin-top:.4rem">' + esc(L.quelleLangue) + '</label><input type="text" id="ll-target-o" data-f="targetOther" value="' + esc(st.targetOther) + '">';
if (st.errors.target) h += '<div class="ll-err" role="alert">' + esc(st.errors.target) + '</div>';
h += '<label for="ll-native" style="display:block;margin-top:.5rem">' + esc(L.langueMaternelle) + '</label><select id="ll-native" data-f="native">' + opts(st.native) + '</select>';
if (st.native === OTHER) h += '<label for="ll-native-o" style="display:block;margin-top:.4rem">' + esc(L.quelleLangue) + '</label><input type="text" id="ll-native-o" data-f="nativeOther" value="' + esc(st.nativeOther) + '">';
if (st.errors.native) h += '<div class="ll-err" role="alert">' + esc(st.errors.native) + '</div>';
if (st.existing) h += '<div class="ll-panel"><p>' + esc(fmt(L.sessionExiste, st.existing.langue)) + '</p><div class="ll-row"><button type="button" class="pri" id="ll-ex-resume" data-exresume="1">' + esc(L.reprendreExistante) + ' ↗</button><button type="button" id="ll-ex-restart" data-exrestart="1">' + esc(L.recommencer) + ' ↗</button></div></div>';
else h += '<div class="ll-row"><button type="button" class="pri" id="ll-start" data-start="1">' + esc(L.commencer) + ' ↗</button><button type="button" id="ll-cancel" data-cancel="1">' + esc(L.annuler) + '</button></div>';
h += '</div>';
}
if (st.sent) h += '<div class="ll-ok" role="status">' + esc(st.sent) + '</div>';
return h;
}); }
sc.render = render;
function validate(){ var e = {}, t = val(st.target, st.targetOther), n = val(st.native, st.nativeOther);
if (!st.target) e.target = L.choisirCible; else if (!t) e.target = L.ecrireLangue;
if (!st.native) e.native = L.choisirMaternelle; else if (!n) e.native = L.ecrireLangue;
if (!e.target && !e.native && nrm(t) === nrm(n)) e.target = L.languesIdentiques;
st.errors = e; return Object.keys(e).length ? null : { t:t, n:n }; }
function resumeMsg(s){ return { action:"reprendre_session", langue_cible:s.langue, code:s.code || "", langue_maternelle:s.maternelle || NAT, fichier:s.fichier || "", horodatage:stamp() }; }
function go(o){ if (send(o)) st.sent = L.envoye; else st.errors.global = L.questionVide; render(); }
root.addEventListener("click", function(ev){
var b = ev.target.closest && ev.target.closest("button"); if (!b) return;
if (b.hasAttribute("data-resume")) return go(resumeMsg(S[+b.getAttribute("data-resume")]));
if (b.hasAttribute("data-open")){ st.panel = true; render(); var s = document.getElementById("ll-target"); if (s) s.focus(); return; }
if (b.hasAttribute("data-cancel")){ st.panel = false; st.errors = {}; st.existing = null; render(); var o = document.getElementById("ll-new"); if (o) o.focus(); return; }
if (b.hasAttribute("data-start")){ var v = validate(); if (!v){ render(); return; } var ex = find(v.t);
if (ex){ st.existing = ex; render(); var r = document.getElementById("ll-ex-resume"); if (r) r.focus(); return; }
return go({ action:"nouvelle_session", langue_cible:v.t, langue_maternelle:v.n, recommencer:false, horodatage:stamp() }); }
if (b.hasAttribute("data-exresume")) return go(resumeMsg(st.existing));
if (b.hasAttribute("data-exrestart")){ var v2 = validate(); if (!v2){ render(); return; } return go({ action:"nouvelle_session", langue_cible:v2.t, langue_maternelle:v2.n, recommencer:true, fichier_existant:st.existing.fichier || "", horodatage:stamp() }); }
});
function onField(ev){ var f = ev.target.getAttribute && ev.target.getAttribute("data-f"); if (!f) return; st[f] = ev.target.value;
if (f === "target" || f === "targetOther"){ delete st.errors.target; st.existing = null; } else delete st.errors.native; st.sent = ""; render(); }
root.addEventListener("input", function(ev){ if (ev.target.tagName === "INPUT") onField(ev); });
root.addEventListener("change", function(ev){ if (ev.target.tagName === "SELECT") onField(ev); });
render();
}
function sauvegarde(root, spec){
var st = { sent:"" }, OK = spec.ok !== false, EV = spec.evenement || {};
var sc = new Screen(root, { langue:EV.langue || "" }, "sauvegarde", false);
sc.snapshot = function(){ return { ok:OK }; };
function render(){ sc.paint(function(){
var h = '<p class="ll-sr" role="status">' + esc(OK ? L.sauvegardeOk : L.sauvegardeKo) + '</p><div class="ll-card ' + (OK ? 'll-good' : 'll-bad') + '" style="border-radius:0"><h2>' + esc(OK ? L.sauvegardeOk : L.sauvegardeKo) + '</h2>';
h += '<div class="ll-mut">' + [EV.titre, EV.langue, EV.score].filter(Boolean).map(esc).join(" · ") + '</div>';
if (OK && spec.detail && spec.detail.length) h += '<ul>' + spec.detail.map(function(d){ return '<li>' + esc(d) + '</li>'; }).join("") + '</ul>';
if (!OK) h += '<p class="ll-mut">' + esc(L.rienEnregistre) + '</p>';
h += '<div class="ll-row">' + (OK ? '<button type="button" class="pri" id="ll-sdash" data-s="dash">' + esc(L.retour) + ' ↗</button>' :
'<button type="button" class="pri" id="ll-sretry" data-s="retry">' + esc(L.reessayer) + ' ↗</button><button type="button" id="ll-snosave" data-s="nosave">' + esc(L.revenirSans) + ' ↗</button>') + '</div>';
if (st.sent) h += '<div class="ll-ok" role="status">' + esc(st.sent) + '</div>';
return h + '</div>';
}); }
sc.render = render;
root.addEventListener("click", function(ev){ var b = ev.target.closest && ev.target.closest("[data-s]"); if (!b || st.sent) return; var a = b.getAttribute("data-s");
var o = a === "retry" ? { action:"sauvegarder", nouvel_essai:true, evenement:EV } : { action:"ouvrir_tableau_de_bord", sauvegarde:a === "dash", evenement:EV };
if (send(o)) st.sent = L.envoye; render(); });
render();
}
function mount(id, spec){
var root = typeof id === "string" ? document.getElementById(id) : id;
if (!root){ return; }
MOUNTS++;
if (root.getAttribute("data-ll-mounted") === "1") return;
root.setAttribute("data-ll-mounted", "1");
css(); labels(spec.ui);
try {
var e = spec.ecran;
if (e === "quiz") return quiz(root, spec);
if (e === "lecon") return lecon(root, spec);
if (e === "tableau") return tableau(root, spec);
if (e === "reglages") return reglages(root, spec);
if (e === "pratique_libre") return pratiqueLibre(root, spec);
if (e === "carte") return carte(root, spec);
if (e === "lancement") return lancement(root, spec);
if (e === "sauvegarde") return sauvegarde(root, spec);
root.innerHTML = '<div class="ll-root ll-err">Écran inconnu : ' + esc(e) + '</div>';
} catch(err){
root.innerHTML = '<div class="ll-root"><div class="ll-err" role="alert">L\'écran n\'a pas pu s\'afficher : ' + esc(err && err.message) + '</div></div>';
if (typeof LLDBG !== "undefined"){ LLDBG.init({ root:root, ecran:spec && spec.ecran, version:"moteur " + VERSION }); LLDBG.issue("Écran non affiché", err && (err.message || String(err))); }
}
}
return { mount:mount, version:VERSION, labels:L, mounts:function(){ return MOUNTS; }, coursCarnet:coursCarnet };
})();
