(function () {
  "use strict";
  var S = window.SITE || {};
  document.documentElement.classList.add("js");
  var $ = function (s, r) { return (r || document).querySelector(s); };

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function img(src, alt) { return '<img class="media-img" src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">'; }

  /* Lien vidéo -> lecteur (YouTube, Vimeo ou fichier) */
  function embed(url) {
    var m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
    if (m) return '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0" title="Vidéo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return '<iframe src="https://player.vimeo.com/video/' + m[1] + '?autoplay=1" title="Vidéo" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    return '<video src="' + esc(url) + '" controls autoplay playsinline></video>';
  }

  /* Lecteur plein écran */
  var lb = $("#lb"), stage = $("#lbStage"), lastFocus = null;
  function openLb(html) {
    lastFocus = document.activeElement;
    stage.innerHTML = html; lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus();
  }
  function closeLb() {
    lb.hidden = true; stage.innerHTML = ""; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  /* Vidéo en plein écran, avec choix FR / EN si les deux versions existent */
  function openVideo(fr, en) {
    if (!fr && !en) return;
    var html = '<div class="lb__frame" id="lbFrame">' + embed(fr || en) + "</div>";
    if (fr && en) html += '<div class="lb__lang" role="group" aria-label="Langue de la vidéo"><button type="button" class="is-on" data-src="' + esc(fr) + '">Français</button><button type="button" data-src="' + esc(en) + '">English</button></div>';
    openLb(html);
    stage.querySelectorAll(".lb__lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        stage.querySelectorAll(".lb__lang button").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        $("#lbFrame").innerHTML = embed(b.getAttribute("data-src"));
      });
    });
  }
  function videoBtn(label, fr, en, cls) {
    var b = document.createElement("button");
    b.type = "button"; b.className = cls || "vbtn"; b.innerHTML = '<span class="vbtn__i" aria-hidden="true"></span>' + esc(label);
    b.addEventListener("click", function () { openVideo(fr, en); });
    return b;
  }
  $("#lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* Accueil : vidéo drone en boucle ou photo */
  var hero = $("#heroMedia");
  if (S.heroVideo) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hero.innerHTML = reduce && S.heroPoster ? img(S.heroPoster, "Résidence Premium Bonoumin")
      : '<video autoplay muted loop playsinline preload="metadata"' + (S.heroPoster ? ' poster="' + esc(S.heroPoster) + '"' : "") + ' src="' + esc(S.heroVideo) + '" aria-label="Vue aérienne de la Résidence Premium Bonoumin"></video>';
  } else if (S.heroPoster) {
    hero.innerHTML = img(S.heroPoster, "Résidence Premium Bonoumin");
  }

  /* Vidéo de présentation */
  var player = $("#mainPlayer"), pbtn = $(".player__btn", player);
  if (S.mainPoster) { player.classList.add("has-poster"); pbtn.insertAdjacentHTML("afterbegin", img(S.mainPoster, "")); }
  if (S.mainVideo) $("#mainCap").innerHTML = "Visitez la résidence";
  pbtn.addEventListener("click", function () {
    if (!S.mainVideo) { $("#mainCap").innerHTML = "La vidéo de présentation<br><small>sera bientôt disponible</small>"; return; }
    player.innerHTML = embed(S.mainVideo);
  });

  /* Capsules */
  var caps = $("#capsules");
  var anyCap = (S.capsules || []).some(function (c) { return c.video || c.videoEn; });
  if (!anyCap && S.hideEmptyCapsules) caps.hidden = true;
  (S.capsules || []).forEach(function (c) {
    if (S.hideEmptyCapsules && !c.video && !c.videoEn) return;
    var li = document.createElement("li");
    li.className = "capsule reveal" + (c.poster ? " has-poster" : "");
    li.innerHTML = '<button type="button" aria-label="Capsule : ' + esc(c.title) + '">' + (c.poster ? img(c.poster, "") : "") +
      '<span class="capsule__t"><b>Capsule</b>' + esc(c.title) + "</span></button>";
    $("button", li).addEventListener("click", function () { openVideo(c.video, c.videoEn); });
    if (!c.video && !c.videoEn) $("button", li).style.cursor = "default";
    caps.appendChild(li);
  });

  /* Photos des appartements */
  var apts = S.apartments || {}, names = { f2: "F2 meublé", f3: "F3+", f5: "F5+" };
  document.querySelectorAll("[data-apt]").forEach(function (el) {
    var k = el.getAttribute("data-apt");
    if (apts[k]) el.innerHTML = img(apts[k], "Appartement " + names[k]);
  });

  /* Disponibilité des appartements */
  var avail = S.availability || {}, statusLabels = { disponible: "Disponible", bientot: "Bientôt disponible", indisponible: "Indisponible" };
  document.querySelectorAll("[data-apt]").forEach(function (el) {
    var st = avail[el.getAttribute("data-apt")]; if (!statusLabels[st]) return;
    var b = document.createElement("p"); b.className = "status status--" + st; b.textContent = statusLabels[st];
    el.parentNode.insertBefore(b, el);
  });

  /* Vidéos des appartements et du bail professionnel */
  var av = S.apartmentVideos || {};
  Object.keys(av).forEach(function (k) {
    var el = document.querySelector('[data-apt="' + k + '"]'); if (!el || !av[k].length) return;
    var row = document.createElement("div"); row.className = "card__videos";
    av[k].forEach(function (v) { if (v.video || v.videoEn) row.appendChild(videoBtn(v.label, v.video, v.videoEn)); });
    el.parentNode.querySelector(".card__body").appendChild(row);
  });
  var lov = S.localisationVideo || {};
  if (lov.video || lov.videoEn) $("#locVideo").appendChild(videoBtn(lov.label || "Voir la vidéo", lov.video, lov.videoEn));
  var lv = S.leaseVideo || {};
  if (lv.video || lv.videoEn) $("#lease").appendChild(videoBtn(lv.label || "Voir la vidéo", lv.video, lv.videoEn, "vbtn vbtn--lease"));

  /* Galerie */
  var gal = $("#gallery");
  (S.gallery || []).forEach(function (g) {
    var li = document.createElement("li");
    li.className = "reveal";
    if (g.src) {
      li.innerHTML = '<button type="button" aria-label="Agrandir : ' + esc(g.label) + '">' + img(g.src, g.label) + '<span class="gal__l">' + esc(g.label) + "</span></button>";
      $("button", li).addEventListener("click", function () { openLb('<figure class="lb__fig"><img src="' + esc(g.src) + '" alt="' + esc(g.label) + '"><figcaption>' + esc(g.label) + "</figcaption></figure>"); });
    } else {
      li.innerHTML = '<div class="ph"><span>PHOTO · ' + esc(g.label) + "</span></div>";
    }
    gal.appendChild(li);
  });

  /* Carte */
  if (S.mapQuery) {
    $("#map").innerHTML = '<iframe title="Carte : Résidence Premium Bonoumin, Riviera 2 – Bonoumin, Cocody" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
      encodeURIComponent(S.mapQuery) + '&z=16&output=embed"></iframe>';
  }

  /* Coordonnées et WhatsApp */
  var wa = "https://wa.me/" + (S.whatsapp || "");
  var waText = "Bonjour, je souhaite réserver une visite de la Résidence Premium Bonoumin.";
  $("#waBtn").href = wa + "?text=" + encodeURIComponent(waText);
  var co = [];
  if (S.phones && S.phones.length) co.push(S.phones.map(function (p) { return '<a href="tel:+225' + p.replace(/\s/g, "") + '">' + esc(p) + "</a>"; }).join(" · "));
  if (S.email) co.push('<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>");
  if (S.address) co.push(esc(S.address));
  $("#coords").innerHTML = co.map(function (x) { return "<li>" + x + "</li>"; }).join("");

  /* Formulaire */
  var form = $("#form"), msg = $("#formMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = [];
    ["nom", "telephone"].forEach(function (n) {
      var f = form.elements[n], ok = f.value.trim().length > 1;
      f.closest(".field").classList.toggle("is-error", !ok); if (!ok) bad.push(f);
    });
    var em = form.elements.email;
    if (em.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) { em.closest(".field").classList.add("is-error"); bad.push(em); }
    else em.closest(".field").classList.remove("is-error");
    if (bad.length) { msg.className = "form__msg is-error"; msg.textContent = "Merci d'indiquer au moins votre nom et votre téléphone."; bad[0].focus(); return; }

    var d = {}; new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (S.formEndpoint) {
      msg.className = "form__msg"; msg.textContent = "Envoi en cours…";
      d._subject = "Demande de visite — Résidence Premium Bonoumin";
      fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); msg.textContent = "Merci ! Votre demande a bien été envoyée. Notre équipe vous recontacte rapidement."; })
        .catch(function () { msg.className = "form__msg is-error"; msg.innerHTML = 'L\'envoi n\'a pas abouti. Écrivez-nous sur <a href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>.'; });
      return;
    }
    var t = "Bonjour, je souhaite réserver une visite de la Résidence Premium Bonoumin.\n\n" +
      "Nom : " + d.nom + (d.societe ? "\nSociété : " + d.societe : "") + "\nTéléphone : " + d.telephone +
      (d.email ? "\nE-mail : " + d.email : "") + "\nAppartement souhaité : " + d.appartement + "\nType de bail : " + d.bail +
      (d.message ? "\n\nMessage : " + d.message : "");
    window.open(wa + "?text=" + encodeURIComponent(t), "_blank", "noopener");
    msg.className = "form__msg"; msg.textContent = "Votre demande s'ouvre dans WhatsApp : il ne reste qu'à l'envoyer.";
  });

  /* Menu mobile */
  var burger = $("#burger"), nav = $("#nav");
  function setMenu(open) { nav.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu"); }
  burger.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });

  /* En-tête au défilement + rubrique active */
  var header = $(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["residence", "appartements", "galerie", "localisation"].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
