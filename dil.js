// Türkçe tarayıcıda Türkçe, diğerlerinde İngilizce; düğme değiştirir
function dil(k) { document.documentElement.lang = k; try { localStorage.setItem("dil", k) } catch (e) {} }
let kayitli = null; try { kayitli = localStorage.getItem("dil") } catch (e) {}
dil(kayitli || (navigator.language.startsWith("tr") ? "tr" : "en"));
addEventListener("DOMContentLoaded", () => document.getElementById("dil").onclick = () => dil(document.documentElement.lang === "tr" ? "en" : "tr"));
