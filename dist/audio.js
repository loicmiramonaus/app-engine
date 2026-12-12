var AUDIO = (function(){
var ok = typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
var READY = null, RATE = null, Q = { lines:[], i:0, opts:null, playing:false, timer:null };
var PREF = ["Microsoft Zira - English (United States)", "Microsoft David - English (United States)"];
var GOOD = /natural|neural|online|enhanced|premium|google/i, BAD = /espeak|novelty|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|kathy/i;
function ready(){
if (!ok) return Promise.resolve([]);
if (READY) return READY;
READY = new Promise(function(res){
var v = speechSynthesis.getVoices(); if (v && v.length) { res(v); return; }
var done = false, fin = function(){ if (done) return; done = true; res(speechSynthesis.getVoices() || []); };
try { speechSynthesis.addEventListener("voiceschanged", fin); } catch(e){ speechSynthesis.onvoiceschanged = fin; }
setTimeout(fin, 1500);
});
return READY;
}
function base(l){ return String(l || "").toLowerCase().split(/[-_]/)[0]; }
function voices(lang){
if (!ok) return [];
var all = speechSynthesis.getVoices() || [], b = base(lang), exact = String(lang || "").toLowerCase().replace("_","-");
var list = all.filter(function(v){ return v.lang && base(v.lang) === b && !BAD.test(v.name); });
function score(v){
var s = 0, i = PREF.indexOf(v.name);
if (b === "en" && i >= 0) s += 100 - i;
if (GOOD.test(v.name)) s += 20;
if (v.lang.toLowerCase().replace("_","-") === exact) s += 10;
if (v.localService === false) s += 2;
return s;
}
return list.sort(function(a, c){ return score(c) - score(a); });
}
function levelRate(level){ var l = String(level || "").toUpperCase(); return (l === "A1" || l === "A2") ? 0.8 : (l === "B1" ? 0.9 : 1.0); }
function split(text){
return String(text || "").replace(/\|/g, "").match(/[^.!?…。！？]+[.!?…。！？]*["»”']?\s*/g) || [String(text || "")];
}
function state(){ if (Q.opts && Q.opts.onState) { try { Q.opts.onState({ playing:Q.playing, index:Q.i, total:Q.lines.length }); } catch(e){} } }
function speakAt(){
if (!ok || Q.i < 0 || Q.i >= Q.lines.length){ Q.playing = false; state(); return; }
var line = Q.lines[Q.i], o = Q.opts || {}, vs = voices(o.lang);
var u = new SpeechSynthesisUtterance(line.texte);
u.lang = o.lang || "en-US";
if (vs.length){ var k = typeof line.voix === "number" ? line.voix % Math.min(vs.length, 2) : 0; u.voice = vs[k] || vs[0]; }
u.rate = RATE || levelRate(o.level); u.pitch = 1; u.volume = 1;
u.onend = function(){ if (!Q.playing) return; Q.i++; state(); if (Q.i < Q.lines.length) Q.timer = setTimeout(speakAt, 350); else { Q.playing = false; Q.i = Q.lines.length - 1; state(); } };
u.onerror = function(){ Q.playing = false; state(); };
speechSynthesis.speak(u);
}
function play(lines, opts){
if (!ok) return Promise.resolve(false);
stop();
var arr = [];
if (typeof lines === "string") split(lines).forEach(function(s){ if (s.trim()) arr.push({ texte:s.trim(), voix:0 }); });
else (lines || []).forEach(function(l){ split(l.texte).forEach(function(s){ if (s.trim()) arr.push({ texte:s.trim(), voix:l.voix || 0 }); }); });
Q.lines = arr; Q.i = opts && typeof opts.start === "number" ? opts.start : 0; Q.opts = opts || {};
return ready().then(function(){ Q.playing = true; state(); speakAt(); return true; });
}
function stop(){ if (!ok) return; clearTimeout(Q.timer); Q.playing = false; try { speechSynthesis.cancel(); } catch(e){} state(); }
function jump(d){ if (!ok || !Q.lines.length) return; clearTimeout(Q.timer); try { speechSynthesis.cancel(); } catch(e){}
Q.i = Math.max(0, Math.min(Q.lines.length - 1, Q.i + d)); Q.playing = true; state(); speakAt(); }
return { supported:function(){ return ok; }, ready:ready, voices:voices, play:play, stop:stop,
prev:function(){ jump(-1); }, next:function(){ jump(1); }, levelRate:levelRate,
setRate:function(r){ RATE = r; }, rate:function(level){ return RATE || levelRate(level); }, split:split };
})();
