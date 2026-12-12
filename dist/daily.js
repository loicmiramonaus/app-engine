var DAILY = (function(){
function pad(n){ return (n < 10 ? "0" : "") + n; }
function today(d){ d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth()+1) + "-" + pad(d.getDate()); }
function timezone(){ try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch(e){ return ""; } }
function plan(H, now){
H = H || {}; var t = today(now), seuil = typeof H.seuil === "number" ? H.seuil : 70;
var rate = H.controle && !H.controle.reussi && typeof H.controle.score === "number" && H.controle.score < seuil ? H.controle : null;
var aFaire = H.controle_a_faire && H.controle_a_faire.lecon ? H.controle_a_faire : null;
var revisionsAFaire = (H.revisions_dues || 0) > 0 && H.revisions_faites_le !== t;
var r = {
date: t,
revisions: revisionsAFaire ? "a_faire" : (H.revisions_faites_le === t ? "faites" : "aucune_due"),
etape: "", lecon: "disponible", controle: "aucun",
lecon_a_controler: null, lecon_a_retravailler: rate ? rate.lecon : null, message: ""
};
if (rate){
r.lecon = "alerte_controle_a_repasser";
if (rate.date === t){
r.controle = "a_repasser_demain";
r.etape = revisionsAFaire ? "revisions" : "pratique_libre";
r.message = "Contrôle de " + rate.lecon + " à repasser demain, après une révision ciblée.";
} else {
r.controle = "a_repasser";
r.etape = revisionsAFaire ? "revisions" : "revision_ciblee";
r.message = "Révision ciblée sur " + rate.lecon + ", puis nouveau contrôle.";
}
return r;
}
if (H.derniere_lecon === t){
r.lecon = "alerte_deja_faite";
if (aFaire){ r.controle = "demain"; r.lecon_a_controler = aFaire.lecon; }
r.etape = revisionsAFaire ? "revisions" : "pratique_libre";
r.message = "Leçon du jour terminée. Son contrôle ouvrira ta prochaine séance.";
return r;
}
if (aFaire && aFaire.date_lecon !== t){
r.controle = "a_faire"; r.lecon_a_controler = aFaire.lecon; r.lecon = "alerte_controle_a_faire";
r.etape = revisionsAFaire ? "revisions" : "controle";
r.message = (revisionsAFaire ? "Révisions du jour, puis contrôle de " : "Contrôle de ") + aFaire.lecon + ", puis nouvelle leçon.";
return r;
}
r.etape = revisionsAFaire ? "revisions" : "lecon";
r.message = revisionsAFaire ? "Commence par tes révisions du jour, puis ta leçon." : "Ta leçon du jour t'attend.";
return r;
}
return { today:today, timezone:timezone, stamp:function(){ return { date_locale:today(), fuseau:timezone() }; }, plan:plan };
})();
