var LLTR = (function(){
var C = null, S = { mode:"mot", open:null, fr:{}, lookups:[], sentences:[], toRevise:[], asked:{}, rc:{}, rcSeen:[], rcData:{}, rcFull:{} };
var ADV = { B2:1, C1:1, C2:1 }, BOUND = null, DOCBOUND = false;
var L = { selection:"Sélection :", mot:"Mot", phrase:"Phrase", hintMot:"Clique sur un mot pour le traduire.", hintPhrase:"Clique sur une phrase pour la traduire.",
voirEn:"Voir la traduction", formeBase:"forme de base : ", ecouter:"🔊 Écouter", ecouterPhrase:"🔊 Écouter la phrase",
ajouterRev:"Ajouter à mes révisions", ajouteRev:"Ajouté aux révisions ✓", ajouteeRev:"Ajoutée aux révisions ✓",
absent:"Ce mot n'est pas dans le glossaire de cet écran.", demander:"Demander à Claude", envoye:"Demande envoyée", fermer:"Fermer",
tradPhrase:"Traduction de la phrase", tradDe:"Traduction de ", envoiImpossible:"Envoi impossible depuis cet écran.",
rappel:"💡 Rappel", masquerRappel:"Masquer le rappel", regle:"Règle", construction:"Construction", quand:"Quand l'utiliser", piege:"Piège", exemples:"Exemples", revoir:"Revoir le cours complet", masquerCours:"Masquer le cours", enSavoirPlus:"En savoir plus", ouvrirBiblio:"Ouvrir dans ma bibliothèque ↗" };
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function key(s){return String(s).toLowerCase().normalize("NFC").replace(/[’]/g,"'").trim();}
function plain(i){ return C.sent[i] ? C.sent[i][0].replace(/\|/g,"") : ""; }
function css(){
if (document.getElementById("lltr-css")) return;
var st = document.createElement("style"); st.id = "lltr-css";
st.textContent =
".lltr-w,.lltr-sp{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}.lltr-w{cursor:pointer;border-radius:3px;border-bottom:1px dotted var(--mut,#888)}"+
".lltr-w:hover,.lltr-w.on{background:var(--acc-t,rgba(47,111,237,.14))}"+
".lltr-sp{cursor:pointer;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}"+
".lltr-sp:hover{background:var(--acc-t,rgba(47,111,237,.10))}"+
".lltr-sp.on{background:var(--acc-t,rgba(47,111,237,.20));outline:1px solid var(--acc,#2f6fed)}"+
".lltr-w:focus-visible,.lltr-sp:focus-visible,.lltr-b button:focus-visible,.lltr-mode button:focus-visible{outline:3px solid var(--acc,#2f6fed);outline-offset:2px}"+
".lltr-mode{display:inline-flex;align-items:center;gap:.4rem;margin:0 0 .6rem;font-size:.9rem;flex-wrap:wrap}"+
".lltr-mode .lb{color:var(--mut,#666)}"+
".lltr-mode .seg{display:inline-flex;border:1px solid var(--bd,#ccc);border-radius:999px;overflow:hidden}"+
".lltr-mode button{font:inherit;padding:.3rem .9rem;border:0;background:var(--bg2,#f4f6fa);color:var(--fg,inherit);cursor:pointer}"+
".lltr-mode button[aria-checked=true]{background:var(--acc,#2f6fed);color:#fff;font-weight:600}"+
".lltr-mode .hint{color:var(--mut,#666);font-size:.8rem}"+
".lltr-b{position:absolute;z-index:5;min-width:min(220px,calc(100vw - 24px));max-width:min(340px,calc(100vw - 24px));box-sizing:border-box;overflow-wrap:anywhere;background:var(--bg,#fff);color:var(--fg,#1c1f26);border:1px solid var(--bd,#ccc);border-radius:10px;padding:.6rem .7rem;box-shadow:0 6px 20px rgba(0,0,0,.18);font-size:.92rem;line-height:1.4;direction:ltr;text-align:left}"+
".lltr-b .h{font-weight:700;font-size:1rem}.lltr-b .m{color:var(--mut,#666);font-size:.82rem}"+
".lltr-b .row{display:flex;gap:.35rem;flex-wrap:wrap;margin-top:.5rem}"+
".lltr-b button{font:inherit;font-size:.82rem;padding:.25rem .5rem;border-radius:7px;border:1px solid var(--bd,#ccc);background:var(--bg2,#f4f6fa);color:var(--fg,inherit);cursor:pointer}"+
".lltr-b .st{font-size:.8rem;color:var(--ok,#2e7d32);margin-top:.3rem}"+
".lltr-rcb{font:inherit;font-size:.85rem;padding:.25rem .7rem;border-radius:999px;border:1px solid var(--acc,#2f6fed);background:transparent;color:var(--acc,#2f6fed);cursor:pointer;margin:.3rem 0}"+
".lltr-rcb[aria-expanded=true]{background:var(--acc-t,rgba(47,111,237,.14))}"+
".lltr-rcb:focus-visible,.lltr-rcp button:focus-visible{outline:3px solid var(--acc,#2f6fed);outline-offset:2px}"+
".lltr-rcp{border-left:4px solid var(--acc,#2f6fed);background:var(--bg2,#f4f6fa);border-radius:8px;padding:.6rem .8rem;margin:.2rem 0 .6rem;font-size:.93rem}"+
".lltr-rcp h4{margin:0 0 .3rem;font-size:.98rem}.lltr-rcp dl{margin:0}.lltr-rcp dt{font-weight:600;margin-top:.35rem}.lltr-rcp dd{margin:0}"+
".lltr-rcp ul{margin:.2rem 0 0;padding-left:1.1rem}.lltr-rcp li{margin:.15rem 0}.lltr-rcp .tr{color:var(--mut,#666);font-style:italic;font-size:.85rem}"+
".lltr-rcfull{margin-top:.6rem;padding-top:.5rem;border-top:1px solid var(--bd,#ccc)}.lltr-rcfull h5{margin:.5rem 0 .2rem;font-size:.95rem}.lltr-rcfull p{margin:.2rem 0}.lltr-rcl{font-weight:700;color:var(--acc,#2f6fed)}.lltr-rclink{font-size:.85rem;color:var(--acc,#2f6fed);margin-left:.4rem}"+
".lltr-rcp button{font:inherit;font-size:.82rem;padding:.25rem .6rem;border-radius:7px;border:1px solid var(--bd,#ccc);background:var(--bg,#fff);color:var(--fg,inherit);cursor:pointer;margin-top:.5rem}";
document.head.appendChild(st);
}
function tokens(text){
if (text.indexOf("|") >= 0){
return text.split("|").map(function(t){ return { t:t, w:/[\p{L}\p{N}]/u.test(t) }; });
}
var out = [], re = /[\p{L}\p{M}\p{N}]+(?:['’\-][\p{L}\p{M}\p{N}]+)*/gu, m, last = 0;
while ((m = re.exec(text))){ if (m.index > last) out.push({t:text.slice(last,m.index), w:false}); out.push({t:m[0], w:true}); last = re.lastIndex; }
if (last < text.length) out.push({t:text.slice(last), w:false});
return out;
}
function sentence(i){
var s = C.sent[i]; if (!s) return "";
var base = ' data-i="'+i+'" dir="'+(C.dir||"ltr")+'" lang="'+esc(C.target)+'"';
if (!C.enabled) return '<span class="lltr-s"'+base+'>'+esc(plain(i))+'</span>';
if (S.mode === "phrase"){
var pid = "lltr-p-"+i, on = S.open === pid;
return '<span class="lltr-s lltr-sp'+(on?" on":"")+'" id="'+pid+'" data-ps="'+i+'" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="'+on+'"'+base+'>'+esc(plain(i))+'</span>';
}
var tk = tokens(s[0]), h = "", j = 0, n = 0, sep = s[0].indexOf("|") >= 0 ? "" : " ";
while (j < tk.length){
if (!tk[j].w){ h += esc(tk[j].t); j++; continue; }
var best = null, bestEnd = j, words = [], k = j;
while (k < tk.length && words.length < 4){
if (tk[k].w){ words.push(tk[k].t); var kk = key(words.join(sep)); if (C.gloss[kk]) { best = kk; bestEnd = k; } }
else if (!/^[\s\-]*$/.test(tk[k].t)) break;
k++;
}
var raw = "", id = "lltr-"+i+"-"+(n++);
if (best){ for (var q = j; q <= bestEnd; q++) raw += tk[q].t; j = bestEnd + 1; }
else { raw = tk[j].t; best = key(raw); j++; }
h += '<span class="lltr-w'+(S.open===id?" on":"")+'" id="'+id+'" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="'+(S.open===id)+'" data-k="'+esc(best)+'" data-s="'+i+'">'+esc(raw)+'</span>';
}
return '<span class="lltr-s"'+base+'>'+h+'</span>';
}
function toolbar(){
if (!C.enabled) return "";
function b(m, label){ return '<button type="button" role="radio" id="lltr-mode-'+m+'" data-mode="'+m+'" aria-checked="'+(S.mode===m)+'" tabindex="'+(S.mode===m?0:-1)+'">'+label+'</button>'; }
return '<div class="lltr-mode"><span class="lb" id="lltr-mode-lb">'+esc(L.selection)+'</span><span class="seg" role="radiogroup" aria-labelledby="lltr-mode-lb">'+b("mot",esc(L.mot))+b("phrase",esc(L.phrase))+'</span>'+
'<span class="hint">'+esc(S.mode==="mot"?L.hintMot:L.hintPhrase)+'</span></div>';
}
function wordBubble(k, raw){
var g = C.gloss[k], adv = ADV[C.level] && C.defFirst !== false && !S.fr[k], h = '<div class="h" lang="'+esc(C.target)+'" dir="'+(C.dir||"ltr")+'">'+esc(raw||k)+'</div>';
if (g){
if (adv && g[3]){
h += '<div lang="'+esc(C.target)+'">'+esc(g[3])+'</div><div class="row"><button type="button" data-a="fr">'+esc(L.voirEn)+'</button>';
} else {
h += '<div>'+esc(g[0])+'</div><div class="m">'+[g[1], g[2] && key(g[2])!==k ? L.formeBase+g[2] : ""].filter(Boolean).map(esc).join(" · ")+'</div><div class="row">';
}
h += '<button type="button" data-a="say" data-dbg-silent>'+esc(L.ecouter)+'</button>';
h += '<button type="button" data-a="rev">'+esc(S.toRevise.indexOf(k)>=0?L.ajouteRev:L.ajouterRev)+'</button>';
} else {
h += '<div class="m">'+esc(L.absent)+'</div><div class="row">';
h += '<button type="button" data-a="say" data-dbg-silent>'+esc(L.ecouter)+'</button>';
h += '<button type="button" data-a="ask">'+esc(S.asked[k]?L.envoye:L.demander)+'</button>';
}
return h + '<button type="button" data-a="close">'+esc(L.fermer)+'</button></div>';
}
function phraseBubble(i){
var rk = "phrase:"+plain(i);
return '<div class="m">'+esc(L.tradPhrase)+'</div><div lang="'+esc(C.nativeCode||"")+'">'+esc(C.sent[i][1])+'</div><div class="row">'+
'<button type="button" data-a="say" data-dbg-silent>'+esc(L.ecouterPhrase)+'</button>'+
'<button type="button" data-a="rev">'+esc(S.toRevise.indexOf(rk)>=0?L.ajouteeRev:L.ajouterRev)+'</button>'+
'<button type="button" data-a="close">'+esc(L.fermer)+'</button></div>';
}
function recall(id, R){
if (R) S.rcData[id] = R; R = S.rcData[id]; if (!R) return "";
var open = !!S.rc[id], h = '<div class="lltr-rc" data-rcid="'+esc(id)+'">';
h += '<button type="button" class="lltr-rcb" id="lltr-rcb-'+esc(id)+'" data-rc="'+esc(id)+'" aria-expanded="'+open+'" aria-controls="lltr-rcp-'+esc(id)+'">'+esc(open?L.masquerRappel:L.rappel)+(R.titre?" : "+esc(R.titre):"")+'</button>';
if (open){
h += '<div class="lltr-rcp" id="lltr-rcp-'+esc(id)+'" role="region" aria-label="'+esc(L.rappel.replace(/^\W+/,"")+" "+(R.titre||""))+'"><dl>';
[[L.regle,R.regle],[L.construction,R.construction],[L.quand,R.quand],[L.piege,R.piege]].forEach(function(x){ if (x[1]) h += '<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>'; });
h += '</dl>';
if (R.ex && R.ex.length){ h += '<dt style="font-weight:600;margin-top:.35rem">'+esc(L.exemples)+'</dt><ul>'; R.ex.forEach(function(i){ if (C.sent[i]) h += '<li>'+sentence(i)+'<div class="tr">'+esc(C.sent[i][1])+'</div></li>'; }); h += '</ul>'; }
if (R.complet && R.complet.length){
var fo = !!S.rcFull[id];
h += '<button type="button" data-rcfull="'+esc(id)+'" aria-expanded="'+fo+'">'+esc(fo?L.masquerCours:L.revoir)+'</button>';
if (fo){
h += '<div class="lltr-rcfull" role="region" aria-label="'+esc(L.revoir)+'">'+(R.lecon?'<div class="lltr-rcl">'+esc(R.lecon)+'</div>':'');
R.complet.forEach(function(sec){
h += '<h5>'+esc(sec.titre||"")+'</h5>'+(sec.texte?'<p>'+esc(sec.texte)+'</p>':'');
if (sec.ex && sec.ex.length){ h += '<ul>'; sec.ex.forEach(function(i){ if (C.sent[i]) h += '<li>'+sentence(i)+'<div class="tr">'+esc(C.sent[i][1])+'</div></li>'; }); h += '</ul>'; }
if (sec.plus) h += '<details><summary>'+esc(L.enSavoirPlus)+'</summary><p>'+esc(sec.plus)+'</p></details>';
});
h += '</div>';
}
}
if (R.biblio && /^https:\/\//.test(R.biblio)) h += ' <a class="lltr-rclink" href="'+esc(R.biblio)+'" target="_blank" rel="noopener">'+esc(L.ouvrirBiblio)+'</a>';
h += '</div>';
}
return h + '</div>';
}
function redrawRecall(id, focusSel){
var box = C.root.querySelector('.lltr-rc[data-rcid="'+(window.CSS&&CSS.escape?CSS.escape(id):id)+'"]'); if (!box) return;
var tmp = document.createElement("div"); tmp.innerHTML = recall(id); box.replaceWith(tmp.firstChild);
var f = focusSel && C.root.querySelector(focusSel); if (f) f.focus();
}
function setOn(el, on){ if (!el) return; el.classList.toggle("on", on); el.setAttribute("aria-expanded", String(on)); }
function closeB(focusBack){
var b = C.root.querySelector(".lltr-b"); if (b) b.remove();
var prev = S.open && document.getElementById(S.open);
if (prev){ setOn(prev, false); if (focusBack) prev.focus(); }
S.open = null;
}
function openB(el, keepFocus){
var b = C.root.querySelector(".lltr-b"); if (b) b.remove();
var old = S.open && document.getElementById(S.open); if (old && old !== el) setOn(old, false);
S.open = el.id; setOn(el, true);
b = document.createElement("div"); b.className = "lltr-b"; b.setAttribute("role","dialog");
if (el.hasAttribute("data-ps")){
var i = +el.getAttribute("data-ps");
b.setAttribute("data-kind","phrase"); b.setAttribute("data-s", i); b.setAttribute("aria-label",L.tradPhrase);
b.innerHTML = phraseBubble(i);
} else {
var k = el.getAttribute("data-k");
b.setAttribute("data-kind","mot"); b.setAttribute("data-k", k); b.setAttribute("data-raw", el.textContent); b.setAttribute("data-s", el.getAttribute("data-s"));
b.setAttribute("aria-label",L.tradDe+el.textContent); b.innerHTML = wordBubble(k, el.textContent);
}
var host = C.root; if (getComputedStyle(host).position === "static") host.style.position = "relative";
host.appendChild(b);
var rs = el.getClientRects(), r = rs.length ? rs[rs.length-1] : el.getBoundingClientRect(), hr = host.getBoundingClientRect();
var left = Math.max(0, Math.min(r.left - hr.left, host.clientWidth - b.offsetWidth));
b.style.left = left + "px"; b.style.top = (r.bottom - hr.top + 6) + "px";
if (!keepFocus){ var f = b.querySelector("button"); if (f) f.focus(); }
if (typeof LLDBG !== "undefined" && !(b.offsetWidth > 0 && b.offsetHeight > 0)) LLDBG.bubbleMissing(el.textContent);
}
function logWord(k, i){ if (!S.lookups.some(function(x){return x.item===k;})) S.lookups.push({type:"mot", item:k, phrase:plain(i)}); }
function logPhrase(i){ var p = plain(i); if (!S.sentences.some(function(x){return x.phrase===p;})) S.sentences.push({type:"phrase", item:null, phrase:p}); }
function speak(text){
if (C.speak) { C.speak(text); return; }
if (!("speechSynthesis" in window)) return;
speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = C.target;
var v = speechSynthesis.getVoices().filter(function(x){return x.lang && x.lang.toLowerCase().indexOf(C.target.toLowerCase().split("-")[0])===0;});
if (v.length) u.voice = v[0]; u.rate = ADV[C.level] ? 1 : 0.85; speechSynthesis.speak(u);
}
function rerenderAll(){
C.root.querySelectorAll(".lltr-rc[data-rcid]").forEach(function(b){ var tmp = document.createElement("div"); tmp.innerHTML = recall(b.getAttribute("data-rcid")); b.replaceWith(tmp.firstChild); });
C.root.querySelectorAll(".lltr-s[data-i]").forEach(function(sp){
var tmp = document.createElement("span"); tmp.innerHTML = sentence(+sp.getAttribute("data-i")); sp.replaceWith(tmp.firstChild);
});
var tb = C.root.querySelector(".lltr-mode");
if (tb){ var tmp2 = document.createElement("div"); tmp2.innerHTML = toolbar(); if (tmp2.firstChild) tb.replaceWith(tmp2.firstChild); else tb.remove(); }
}
function setMode(m, focus){
if (m !== "mot" && m !== "phrase") return;
closeB(false); S.mode = m; rerenderAll();
if (C.onMode) { try { C.onMode(m); } catch(e){} }
if (focus){ var b = document.getElementById("lltr-mode-"+m); if (b) b.focus(); }
}
function activate(el, keepFocus){
var shown = C.root.querySelector(".lltr-b");
if (S.open === el.id && shown && shown.offsetWidth > 0){ closeB(!keepFocus); return; }
if (el.hasAttribute("data-ps")) logPhrase(+el.getAttribute("data-ps"));
else logWord(el.getAttribute("data-k"), +el.getAttribute("data-s"));
openB(el, keepFocus);
}
function onClick(ev){
ev.lltrHandled = true; // le bouton cliqué peut être redessiné : ne pas le prendre pour un clic extérieur
var t = ev.target;
var tk = tapKey(t);
if (tk && TAP.key === tk && Date.now() - TAP.at < 800){ if (t.closest && (t.closest(".lltr-w") || t.closest(".lltr-sp"))) ev.stopPropagation(); return; }
handle(t, ev);
}
function handle(t, ev){
var md = t.closest && t.closest("[data-mode]");
if (md){ setMode(md.getAttribute("data-mode"), true); return; }
var rb = t.closest && t.closest("[data-rc]");
if (rb){ var rid = rb.getAttribute("data-rc"); closeB(false); S.rc[rid] = !S.rc[rid]; if (S.rc[rid] && S.rcSeen.indexOf(rid) < 0) S.rcSeen.push(rid); redrawRecall(rid, '#lltr-rcb-'+(window.CSS&&CSS.escape?CSS.escape(rid):rid)); return; }
var rf = t.closest && t.closest("[data-rcfull]");
if (rf){ var fid = rf.getAttribute("data-rcfull"); S.rcFull[fid] = !S.rcFull[fid]; redrawRecall(fid, '[data-rcfull="'+(window.CSS&&CSS.escape?CSS.escape(fid):fid)+'"]'); return; }
var el = t.closest && (t.closest(".lltr-w") || t.closest(".lltr-sp"));
if (el){ if (ev) ev.stopPropagation(); activate(el, true); return; }
var bb = t.closest && t.closest(".lltr-b");
if (bb){
var a = t.getAttribute("data-a"), kind = bb.getAttribute("data-kind"), si = +bb.getAttribute("data-s");
var k = bb.getAttribute("data-k"), raw = bb.getAttribute("data-raw");
var redo = function(extra){ bb.innerHTML = (kind === "phrase" ? phraseBubble(si) : wordBubble(k, raw)) + (extra||""); var f = bb.querySelector('[data-a="'+a+'"]') || bb.querySelector("button"); if (f) f.focus(); };
var rk = kind === "phrase" ? "phrase:"+plain(si) : k;
if (a === "close") closeB(true);
else if (a === "say") speak(kind === "phrase" ? plain(si) : (raw || k));
else if (a === "fr"){ S.fr[k] = true; redo(); }
else if (a === "rev"){ if (S.toRevise.indexOf(rk) < 0) S.toRevise.push(rk); redo(); }
else if (a === "ask" && !S.asked[k]){
S.asked[k] = true; redo();
try { sendPrompt("[traduction] " + JSON.stringify({ action:"traduire_mot", mot:k, phrase:plain(si), langue_cible:C.targetName, langue_maternelle:C.native, niveau:C.level })); }
catch(e){ S.asked[k] = false; redo('<div class="st" role="alert">'+esc(L.envoiImpossible)+'</div>'); }
}
return;
}
if (S.open) closeB(false);
}
var TAP = { key:null, at:0, down:null };
var TAPSEL = ".lltr-w, .lltr-sp, .lltr-b [data-a], [data-rc], [data-rcfull], [data-mode]";
function tapTarget(t){ if (!C || !C.enabled || !t || !t.closest) return null; var el = t.closest(TAPSEL); return el && C.root.contains(el) ? el : null; }
function tapKey(t){
var el = t && t.closest ? t.closest(TAPSEL) : null; if (!el) return null;
if (el.id) return "id:" + el.id;
var bb = el.closest(".lltr-b");
if (bb && el.hasAttribute("data-a")) return "b:" + (bb.getAttribute("data-k") || "") + ":" + (bb.getAttribute("data-s") || "") + ":" + el.getAttribute("data-a");
return "a:" + (el.getAttribute("data-rcfull") || el.getAttribute("data-rc") || el.getAttribute("data-mode") || "");
}
function onDown(ev){ var el = tapTarget(ev.target); TAP.down = el ? { key:tapKey(el), x:ev.clientX, y:ev.clientY, t:Date.now() } : null; }
function onUp(ev){
var d = TAP.down; TAP.down = null; if (!d) return;
var el = tapTarget(ev.target); if (!el || tapKey(el) !== d.key) return;
if (Math.abs(ev.clientX - d.x) > 10 || Math.abs(ev.clientY - d.y) > 10 || Date.now() - d.t > 1200) return; // glissement ou appui long : pas un clic
if (ev.button > 0) return;
TAP.key = d.key; TAP.at = Date.now();
handle(ev.target, null);
}
function onKey(ev){
var t = ev.target;
var md = t.closest && t.closest("[data-mode]");
if (md && /^Arrow(Left|Right|Up|Down)$/.test(ev.key)){ ev.preventDefault(); setMode(S.mode === "mot" ? "phrase" : "mot", true); return; }
var el = t.closest && (t.closest(".lltr-w") || t.closest(".lltr-sp"));
if (el && (ev.key === "Enter" || ev.key === " ")){ ev.preventDefault(); activate(el, false); return; }
if (ev.key === "Escape" && S.open){ closeB(true); }
}
return {
init: function(cfg){
var memeRacine = !!C && BOUND === cfg.root; // page qui se redessine (carnet) : on garde la bulle ouverte pour restore()
C = cfg; C.gloss = C.gloss || {}; C.sent = C.sent || [];
if (cfg.ui) Object.keys(cfg.ui).forEach(function(k){ if (typeof cfg.ui[k] === "string" && cfg.ui[k]) L[k] = cfg.ui[k]; });
if (cfg.mode === "phrase" || cfg.mode === "mot") S.mode = cfg.mode;
var g = {}; Object.keys(C.gloss).forEach(function(k){ g[key(k)] = C.gloss[k]; }); C.gloss = g;
css();
if (BOUND && BOUND !== C.root){ BOUND.removeEventListener("click", onClick); BOUND.removeEventListener("keydown", onKey); }
if (BOUND !== C.root){ C.root.addEventListener("click", onClick); C.root.addEventListener("keydown", onKey); BOUND = C.root; }
if (!memeRacine) S.open = null;
if (!DOCBOUND){
DOCBOUND = true;
document.addEventListener("keydown", function(ev){ if (ev.key === "Escape" && S.open && !C.root.contains(ev.target)) closeB(true); });
if (window.PointerEvent){ window.addEventListener("pointerdown", onDown, true); window.addEventListener("pointerup", onUp, true); }
else { window.addEventListener("mousedown", onDown, true); window.addEventListener("mouseup", onUp, true); }
document.addEventListener("click", function(ev){ if (S.open && !ev.lltrHandled && !C.root.contains(ev.target)) closeB(false); });
}
},
sentence: sentence,
toolbar: toolbar,
recall: recall,
setMode: function(m){ setMode(m, false); },
getMode: function(){ return S.mode; },
restore: function(){ if (S.open){ var el = document.getElementById(S.open); if (el && C.enabled) openB(el, true); else S.open = null; } },
setEnabled: function(on){ C.enabled = !!on; if (!on) closeB(false); rerenderAll(); },
report: function(){ return { mots_consultes:S.lookups.map(function(x){return x.item;}), phrases_traduites:S.sentences.length, a_reviser:S.toRevise.slice(), rappels_consultes:S.rcSeen.map(function(id){ return (S.rcData[id]||{}).titre || id; }), detail:S.lookups.concat(S.sentences) }; },
state: S,
recentTap: function(el){ var k = tapKey(el); return !!k && TAP.key === k && Date.now() - TAP.at < 1500; },
diag: function(){ return { init: !!C, racine_liee: !!C && BOUND === C.root, racine_dans_page: !!C && document.contains(C.root), actif: !!C && !!C.enabled,
bulle_ouverte: S.open, bulle_dans_page: !!(C && C.root.querySelector(".lltr-b")), phrases: C && C.sent ? C.sent.length : 0, mode: S.mode }; }
};
})();
