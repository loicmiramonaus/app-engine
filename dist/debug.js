var LLDBG = (function(){
var C = null, LOG = [], ISSUES = [], S = { banner:false, form:false, note:"", sent:"", err:"" }, PATCHED = false, BOUND = null;
var L = { probleme:"Un problème est survenu", signaler:"Signaler", ignorer:"Ignorer", signalerLien:"Signaler un problème",
noteLabel:"Ce qui s'est passé (facultatif)", notePh:"Par exemple : j'ai cliqué sur un mot et rien ne s'est affiché.",
envoyer:"Envoyer le rapport", annuler:"Annuler", envoye:"Rapport envoyé. Claude prépare la correction.",
impossible:"Envoi impossible depuis cet écran. Décris le problème dans le chat.", sansEffet:"Le bouton « {x} » n'a eu aucun effet.",
erreurAction:"L'action « {x} » a échoué.", envoiEnCours:"Enregistrement du rapport…", enregistre:"Rapport enregistré. Claude le traitera à ta prochaine séance.", bulle:"La traduction du mot « {x} » ne s'est pas affichée.", details:"Détails techniques" };
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function now(){ var d = new Date(); return d.toTimeString().slice(0,8); }
function short(s, n){ s = String(s==null?"":s).replace(/\s+/g," ").trim(); return s.length > n ? s.slice(0,n-1)+"…" : s; }
function css(){
if (document.getElementById("lldbg-css")) return;
var st = document.createElement("style"); st.id = "lldbg-css";
st.textContent =
".lldbg-ban{border:1px solid var(--err,#c62828);border-left:5px solid var(--err,#c62828);background:var(--bg2,#fff5f5);color:var(--fg,inherit);border-radius:10px;padding:.6rem .8rem;margin:.4rem 0 .8rem;font-size:.92rem}"+
".lldbg-ban ul{margin:.3rem 0 0;padding-left:1.1rem}.lldbg-row{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.5rem}"+
".lldbg-ban button,.lldbg-foot button{font:inherit;font-size:.85rem;padding:.3rem .7rem;border-radius:8px;border:1px solid var(--bd,#ccc);background:var(--bg,#fff);color:var(--fg,inherit);cursor:pointer}"+
".lldbg-ban button.pri{background:var(--acc,#2f6fed);border-color:var(--acc,#2f6fed);color:#fff;font-weight:600}"+
".lldbg-ban textarea{width:100%;min-height:4rem;font:inherit;margin-top:.3rem;padding:.4rem;border-radius:8px;border:1px solid var(--bd,#ccc);background:var(--bg,#fff);color:var(--fg,inherit)}"+
".lldbg-ban button:focus-visible,.lldbg-foot button:focus-visible,.lldbg-ban textarea:focus-visible{outline:3px solid var(--acc,#2f6fed);outline-offset:2px}"+
".lldbg-foot{margin-top:1.2rem;text-align:right}.lldbg-foot button{border:0;background:transparent;color:var(--mut,#666);text-decoration:underline;font-size:.8rem}"+
".lldbg-ok{color:var(--ok,#2e7d32);font-size:.85rem;margin-top:.4rem}.lldbg-err{color:var(--err,#c62828);font-size:.85rem;margin-top:.3rem}";
document.head.appendChild(st);
}
function log(type, what){ LOG.push({ t:now(), type:type, quoi:short(what, 80) }); if (LOG.length > 20) LOG.shift(); }
function issue(msg, detail){
var k = msg + "|" + (detail||"");
if (!ISSUES.some(function(x){ return x.k === k; })){ ISSUES.push({ k:k, t:now(), message:short(msg,200), detail:short(detail||"",400) }); if (ISSUES.length > 10) ISSUES.shift(); }
S.banner = true; S.sent = ""; drawBanner();
}
function labelOf(el){
return short(el.getAttribute("aria-label") || el.textContent || el.id || el.tagName, 40);
}
function bannerHTML(){
if (!S.banner && !S.form) return "";
var h = '<div class="lldbg-ban" id="lldbg-ban" role="alert">';
if (ISSUES.length) h += '<strong>⚠ '+esc(L.probleme)+'</strong><ul>'+ISSUES.slice(-3).map(function(x){ return '<li>'+esc(x.message)+'</li>'; }).join("")+'</ul>';
else h += '<strong>'+esc(L.signalerLien)+'</strong>';
if (S.form){
h += '<label for="lldbg-note" style="display:block;margin-top:.5rem">'+esc(L.noteLabel)+'</label><textarea id="lldbg-note" placeholder="'+esc(L.notePh)+'">'+esc(S.note)+'</textarea>';
h += '<div class="lldbg-row"><button class="pri" id="lldbg-send" data-dbg="send" data-dbg-silent>'+esc(L.envoyer)+'</button><button id="lldbg-cancel" data-dbg="cancel" data-dbg-silent>'+esc(L.annuler)+'</button></div>';
} else if (!S.sent){
h += '<div class="lldbg-row"><button class="pri" id="lldbg-report" data-dbg="open" data-dbg-silent>'+esc(L.signaler)+'</button><button id="lldbg-ignore" data-dbg="ignore" data-dbg-silent>'+esc(L.ignorer)+'</button></div>';
}
if (S.sent) h += '<div class="lldbg-ok" role="status">'+esc(S.sent)+'</div>';
if (S.err) h += '<div class="lldbg-err">'+esc(S.err)+'</div>';
return h + '</div>';
}
function drawBanner(focusId){
if (!C || !C.root) return;
var old = document.getElementById("lldbg-ban"), html = bannerHTML();
if (!html){ if (old) old.remove(); return; }
var tmp = document.createElement("div"); tmp.innerHTML = html;
if (old) old.replaceWith(tmp.firstChild); else C.root.insertBefore(tmp.firstChild, C.root.firstChild);
if (focusId){ var f = document.getElementById(focusId); if (f) f.focus(); }
}
function health(){
var h = { sendPrompt: typeof sendPrompt === "function", traduction: typeof LLTR !== "undefined",
motsCliquables: C && C.root ? C.root.querySelectorAll(".lltr-w,.lltr-sp").length : 0,
audio: "speechSynthesis" in window, voix: ("speechSynthesis" in window) ? speechSynthesis.getVoices().length : 0 };
if (typeof LLTR !== "undefined" && LLTR.getMode) h.modeSelection = LLTR.getMode();
if (typeof LLTR !== "undefined" && LLTR.diag){ try { h.traductionEtat = LLTR.diag(); } catch(e){ h.traductionEtat = String(e); } }
if (typeof LL !== "undefined" && LL.mounts) h.montages = LL.mounts();
return h;
}
function report(){
var etat = null;
if (C && typeof C.etat === "function"){ try { etat = C.etat(); } catch(e){ etat = "indisponible"; } }
return { action:"signaler_bug", version:C&&C.version||"", ecran:C&&C.ecran||"", langue:C&&C.langue||"", test_en_cours:!!(C&&C.test),
date_locale:(function(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);})(),
problemes:ISSUES.map(function(x){ return { heure:x.t, message:x.message, detail:x.detail }; }),
dernieres_actions:LOG.slice(), composants:health(), note:short(S.note, 600), etat:etat,
appareil:{ ua:short(navigator.userAgent,160), ecran:window.innerWidth+"x"+window.innerHeight, langue:navigator.language } };
}
function send(){
S.note = (document.getElementById("lldbg-note")||{}).value || S.note;
var msg;
try { msg = "[bug] " + JSON.stringify(report()); } catch(e){ msg = "[bug] " + JSON.stringify({ action:"signaler_bug", ecran:C&&C.ecran||"", note:short(S.note,600), erreur:"rapport incomplet" }); }
if (C && typeof C.sink === "function"){
S.err = ""; S.sent = L.envoiEnCours; drawBanner();
var rep; try { rep = report(); } catch(e){ rep = { action:"signaler_bug", ecran:C.ecran||"", note:short(S.note,600) }; }
Promise.resolve().then(function(){ return C.sink(rep); })
.then(function(){ S.form = false; S.sent = L.enregistre; drawBanner(); })
.catch(function(){ S.sent = ""; S.err = L.impossible; drawBanner(); });
return;
}
try { if (typeof sendPrompt !== "function") throw new Error("sendPrompt absent"); sendPrompt(msg);
S.form = false; S.sent = L.envoye; S.err = ""; }
catch(e){ S.err = L.impossible; }
drawBanner();
}
var LASTPROMPT = 0;
function patchOnce(){
if (PATCHED) return; PATCHED = true;
window.addEventListener("error", function(ev){
if (ev && ev.target && ev.target !== window && (ev.target.src || ev.target.href)) { issue("Ressource non chargée", ev.target.src || ev.target.href); return; }
issue(ev.message || "Erreur", (ev.filename ? ev.filename.split("/").pop() : "") + (ev.lineno ? ":" + ev.lineno : "")); }, true);
window.addEventListener("unhandledrejection", function(ev){ issue("Erreur asynchrone", ev.reason && (ev.reason.message || String(ev.reason))); });
if (typeof window.sendPrompt === "function"){
var orig = window.sendPrompt;
window.sendPrompt = function(m){ LASTPROMPT = Date.now(); log("envoi", String(m).slice(0, 60)); return orig.apply(this, arguments); };
}
var MUT = 0;
try { new MutationObserver(function(list){ MUT += list.length; }).observe(document.body, { subtree:true, childList:true, attributes:true, characterData:true }); } catch(e){}
document.addEventListener("click", function(ev){
var el = ev.target.closest && ev.target.closest('button,[role="button"],[role="tab"],[role="radio"],a[href]');
if (!el || !C || !C.root || !C.root.contains(el) || el.closest("#lldbg-ban")) return;
log("clic", labelOf(el));
if (typeof LLTR !== "undefined" && LLTR.recentTap && LLTR.recentTap(el)) return;
if (el.hasAttribute("data-dbg-silent") || el.tagName === "A" || el.disabled || el.getAttribute("aria-disabled") === "true") return;
var m0 = MUT, p0 = LASTPROMPT, name = labelOf(el);
var where = (el.className || "") + (el.closest && el.closest(".ll-root") ? " dans l'écran" : "");
setTimeout(function(){ if (MUT === m0 && LASTPROMPT === p0) issue(L.sansEffet.replace("{x}", name), (el.id || "") + " | " + where); }, 700);
}, true);
document.addEventListener("keydown", function(ev){ var tg = ev.target && ev.target.tagName; if (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT") return; if (ev.key === "Enter" || ev.key === " " || ev.key === "Escape") log("touche", (ev.key === " " ? "Espace" : ev.key) + " " + labelOf(ev.target)); }, true);
}
function onClick(ev){
var b = ev.target.closest && ev.target.closest("[data-dbg]"); if (!b) return;
var a = b.getAttribute("data-dbg");
if (a === "open"){ S.form = true; S.banner = true; S.sent = ""; S.err = ""; drawBanner("lldbg-note"); }
else if (a === "cancel"){ S.form = false; if (!ISSUES.length) S.banner = false; drawBanner(); }
else if (a === "ignore"){ S.banner = false; ISSUES = []; drawBanner(); }
else if (a === "send"){ send(); }
}
function onInput(ev){ if (ev.target && ev.target.id === "lldbg-note") S.note = ev.target.value; }
return {
init: function(cfg){
C = cfg || {}; css(); patchOnce();
if (cfg.ui) Object.keys(cfg.ui).forEach(function(k){ if (typeof cfg.ui[k] === "string" && cfg.ui[k]) L[k] = cfg.ui[k]; });
if (BOUND !== C.root && C.root){ if (BOUND){ BOUND.removeEventListener("click", onClick); BOUND.removeEventListener("input", onInput); }
C.root.addEventListener("click", onClick); C.root.addEventListener("input", onInput); BOUND = C.root; }
log("écran", C.ecran || "");
},
footer: function(){ return '<div class="lldbg-foot"><button type="button" id="lldbg-foot" data-dbg="open" data-dbg-silent>'+esc(L.signalerLien)+'</button></div>'; },
restore: function(){ var f = document.activeElement && document.activeElement.id === "lldbg-note"; drawBanner(); if (f){ var t = document.getElementById("lldbg-note"); if (t){ t.focus(); t.selectionStart = t.selectionEnd = t.value.length; } } },
guard: function(fn, label){
return function(){ try { return fn.apply(this, arguments); }
catch(e){ issue(L.erreurAction.replace("{x}", label || "action"), e && (e.message || String(e))); } };
},
issue: issue,
log: log,
bubbleMissing: function(word){ issue(L.bulle.replace("{x}", word), ""); },
report: report,
health: health,
selfTest: function(){
var r = [], hl = health();
r.push({ id:"envoi", ok:hl.sendPrompt, type:"appareil", detail: hl.sendPrompt ? "Envoi vers le chat disponible" : "Cet affichage ne peut pas envoyer de message au chat" });
try { var o = JSON.parse(JSON.stringify({ a:"l'été « test »" })); r.push({ id:"json", ok:o.a === "l'été « test »", type:"ecran", detail:"Messages avec apostrophes et guillemets" }); } catch(e){ r.push({ id:"json", ok:false, type:"ecran", detail:String(e) }); }
var needT = !!(C && C.traduction);
r.push({ id:"traduction", ok:hl.traduction || !needT, type:"ecran", detail: hl.traduction ? "Composant de traduction chargé" : (needT ? "Composant de traduction absent alors que l'écran contient du texte en langue cible" : "Écran sans texte en langue cible") });
if (hl.traduction && C && C.root){
var w = C.root.querySelector(".lltr-w,.lltr-sp");
if (w){
try { w.click(); var b = C.root.querySelector(".lltr-b"); var ok = !!(b && b.offsetWidth > 0 && b.offsetHeight > 0);
r.push({ id:"bulle", ok:ok, type:"ecran", detail: ok ? "La bulle de traduction s'ouvre" : "La bulle de traduction ne s'affiche pas" });
if (b) { var close = b.querySelector('[data-a="close"]'); if (close) close.click(); } }
catch(e){ r.push({ id:"bulle", ok:false, type:"ecran", detail:String(e) }); }
} else r.push({ id:"bulle", ok:true, type:"ecran", detail:"Aucun texte traduisible sur cet écran (normal pendant un test)" });
}
r.push({ id:"audio", ok:hl.audio && hl.voix > 0, type:"appareil", detail: !hl.audio ? "Synthèse vocale non prise en charge" : (hl.voix ? hl.voix + " voix disponibles" : "Aucune voix chargée pour l'instant") });
r.push({ id:"erreurs", ok:ISSUES.length === 0, type:"ecran", detail: ISSUES.length ? ISSUES.length + " problème(s) détecté(s) depuis l'ouverture" : "Aucune erreur détectée" });
log("autodiagnostic", r.filter(function(x){return !x.ok;}).length + " échec(s)");
return r;
},
state: function(){ return { issues:ISSUES.slice(), log:LOG.slice(), ui:S }; }
};
})();
