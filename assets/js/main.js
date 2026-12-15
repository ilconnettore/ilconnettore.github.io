// IL CONNETTORE — filtri per categoria, "carica altri", copia link
(function () {
  // Copia link (pagina articolo)
  document.querySelectorAll(".copy-link").forEach(function (b) {
    b.addEventListener("click", function () {
      var done = function () { b.textContent = "Link copiato ✓"; };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.link).then(done);
      else { window.prompt("Copia il link:", b.dataset.link); }
    });
  });

  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var feed = document.getElementById("feed");

  // Fuori dalla homepage le categorie sono semplici link alla home
  if (!feed) return;

  var PAGINA = 9;
  var cards = Array.prototype.slice.call(feed.querySelectorAll(".card"));
  var heroParts = document.querySelectorAll("[data-hero-part]");
  var label = document.getElementById("feed-label");
  var empty = document.getElementById("feed-empty");
  var more = document.getElementById("feed-more");
  var nomi = {};
  chips.forEach(function (c) { nomi[c.dataset.filter] = c.textContent.trim(); });

  var filtro = "tutti", mostrati = PAGINA;

  function leggiHash() {
    var h = decodeURIComponent(location.hash.replace("#", ""));
    return nomi[h] && h !== "tutti" ? h : "tutti";
  }

  function aggiorna() {
    var tutti = filtro === "tutti";
    var lista = cards.filter(function (c) {
      return tutti ? !c.classList.contains("is-hero") : c.dataset.cat === filtro;
    });
    cards.forEach(function (c) { c.hidden = true; });
    lista.slice(0, mostrati).forEach(function (c) { c.hidden = false; });
    Array.prototype.forEach.call(heroParts, function (el) { el.hidden = !tutti; });
    label.textContent = tutti ? "Articoli precedenti" : nomi[filtro];
    empty.hidden = lista.length > 0;
    more.hidden = lista.length <= mostrati;
    chips.forEach(function (c) { c.classList.toggle("on", c.dataset.filter === filtro); });
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function (e) {
      e.preventDefault();
      filtro = c.dataset.filter;
      mostrati = PAGINA;
      history.replaceState(null, "", filtro === "tutti" ? location.pathname : "#" + filtro);
      aggiorna();
      if (filtro !== "tutti") label.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  more.addEventListener("click", function () { mostrati += PAGINA; aggiorna(); });
  window.addEventListener("hashchange", function () { filtro = leggiHash(); mostrati = PAGINA; aggiorna(); });

  filtro = leggiHash();
  aggiorna();
})();
