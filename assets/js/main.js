// IL CONNETTORE — contatore dei puntini (GoatCounter: nessun cookie, nessuno script esterno)
(function () {
  var b = document.body, code = b.dataset.gc;
  if (!code) return;
  var base = "https://" + code + ".goatcounter.com";
  var path = location.pathname;
  var enc = encodeURIComponent;

  // 1) Conta la visita, solo sul sito vero (non in anteprima) e non per i robot
  if (location.hostname === b.dataset.gcHost && !navigator.webdriver) {
    var ref = document.referrer;
    if (ref && ref.indexOf(location.origin) === 0) ref = ""; // navigazione interna
    new Image().src = base + "/count?p=" + enc(path) + "&t=" + enc(document.title) +
      "&r=" + enc(ref) + "&rnd=" + Math.random().toString(36).slice(2);
  }

  // 2) Mostra i numeri ai lettori solo sopra la soglia
  function numero(j) { return parseInt(String(j && j.count || "0").replace(/\D/g, ""), 10) || 0; }
  function leggi(p, fatto) {
    if (!window.fetch) return;
    fetch(base + "/counter/" + p + ".json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j) fatto(numero(j)); })
      .catch(function () {});
  }
  function mostra(box, n, soglia) {
    if (!box || n < soglia) return;
    box.querySelector("[data-puntini-n],[data-letture-n]").textContent = n.toLocaleString("it-IT");
    box.hidden = false;
  }
  var soglia = parseInt(b.dataset.soglia, 10) || 0;
  var sogliaLetture = parseInt(b.dataset.sogliaLetture, 10) || 0;
  leggi("TOTAL", function (n) { mostra(document.querySelector("[data-puntini]"), n, soglia); });
  var letture = document.querySelector("[data-letture]");
  if (letture) leggi(enc(path), function (n) { mostra(letture, n, sogliaLetture); });
})();

// IL CONNETTORE — filtri per categoria, "carica altri", copia link
(function () {
  // Copia link (pagina articolo)
  document.querySelectorAll(".copy-link").forEach(function (b) {
    var testo = b.querySelector(".copy-text") || b;
    var stato = b.parentNode.querySelector("[data-copy-status]");
    var originale = testo.textContent, timer;
    function fatto() {
      testo.textContent = "Link copiato!";
      b.classList.add("is-copied");
      if (stato) stato.textContent = "Link copiato negli appunti";
      clearTimeout(timer);
      timer = setTimeout(function () {
        testo.textContent = originale;
        b.classList.remove("is-copied");
        if (stato) stato.textContent = "";
      }, 2500);
    }
    function vecchioMetodo() {
      // per browser senza navigator.clipboard (o pagine non https)
      var t = document.createElement("textarea");
      t.value = b.dataset.link;
      t.setAttribute("readonly", "");
      t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(t);
      if (ok) fatto(); else window.prompt("Copia il link:", b.dataset.link);
    }
    b.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(b.dataset.link).then(fatto, vecchioMetodo);
      } else {
        vecchioMetodo();
      }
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
