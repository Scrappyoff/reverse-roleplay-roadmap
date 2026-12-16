/*
 * Reverse Roleplay : site de la feuille de route.
 *
 * Tout est lu dans README.md (avancement, étapes) et CHANGELOG.md (nouveautés, captures).
 * Rien à recopier ici : on modifie les deux fichiers, le site suit tout seul.
 *
 * Captures : mettre l'image dans site/captures/ puis, dans CHANGELOG.md, une ligne
 *   ![Légende](site/captures/nom-de-l-image.png)
 * juste sous la nouveauté (ou dans son texte). Voir site/captures/LISEZ-MOI.md.
 */
(function () {
  "use strict";

  var SOURCES = { roadmap: "../README.md", nouveautes: "../CHANGELOG.md" };
  var JOURS_VISIBLES = 3;
  // Animations seulement si le visiteur ne demande pas de les réduire (classe posée dans index.html).
  var ANIM = document.documentElement.classList.contains("anim");

  var STATUTS = {
    "✅": { cle: "fait", texte: "Fait et testé" },
    "🔧": { cle: "encours", texte: "En cours" },
    "⏳": { cle: "afaire", texte: "À faire" },
    "❌": { cle: "echec", texte: "Essayé, ne marche pas" }
  };

  /* ---------- Règles de publication ---------- */

  // Jamais d'adresse IP sur le site.
  var IP = /\b\d{1,3}(?:\.\d{1,3}){3}(?::\d{1,5})?\b/g;
  // Un sujet qui reste hors du site.
  var HORS_SITE = /polic/i;

  function nettoyer(texte) {
    texte = texte.replace(IP, "").replace(/\s{2,}/g, " ");
    if (!HORS_SITE.test(texte)) return texte;
    var finPoint = /\.\s*$/.test(texte);
    // D'abord les morceaux d'une liste « a, b, c », puis les phrases entières.
    var morceaux = texte.replace(/\.\s*$/, "").split(/,\s+/).filter(function (m) { return !HORS_SITE.test(m); });
    texte = morceaux.join(", ");
    if (HORS_SITE.test(texte)) {
      texte = texte.split(/(?<=[.;!?])\s+/).filter(function (p) { return !HORS_SITE.test(p); }).join(" ");
    }
    texte = texte.trim();
    if (!texte || HORS_SITE.test(texte)) return "";
    return finPoint && !/[.!?]$/.test(texte) ? texte + "." : texte;
  }

  /* ---------- Petit Markdown en ligne ---------- */

  function echapper(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function lienSur(url) {
    url = url.trim();
    if (/^https?:\/\//i.test(url)) return url;
    if (/^[a-z]+:/i.test(url) || url.indexOf("//") === 0) return null;
    return cheminDepuisRacine(url);
  }

  // Les chemins du Markdown partent de la racine du dépôt ; le site est dans site/.
  function cheminDepuisRacine(url) {
    url = url.replace(/^\.\//, "");
    if (url.indexOf("site/") === 0) return url.slice(5);
    if (url.charAt(0) === "#" || url.indexOf("../") === 0) return url;
    return "../" + url;
  }

  function enLigne(texte) {
    var codes = [];
    var t = echapper(texte).replace(/`([^`]+)`/g, function (_, c) {
      codes.push("<code>" + c + "</code>");
      return "\u0000" + (codes.length - 1) + "\u0000";
    });
    t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (tout, libelle, url) {
      var sur = lienSur(url.replace(/&amp;/g, "&"));
      return sur ? '<a href="' + echapper(sur) + '">' + libelle + "</a>" : libelle;
    });
    return t.replace(/\u0000(\d+)\u0000/g, function (_, i) { return codes[+i]; });
  }

  function texteBrut(md) {
    return md.replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  }

  /* ---------- Lecture du README ---------- */

  function lireRoadmap(md) {
    var lignes = md.split(/\r?\n/);
    var res = { intro: "", global: null, etapes: [] };
    var etape = null;
    for (var i = 0; i < lignes.length; i++) {
      var l = lignes[i];
      if (!res.intro && i > 0 && l.trim() && !/^[#`*>-]/.test(l.trim()) && !res.etapes.length) {
        res.intro = l.trim();
      }
      var g = l.match(/Avancement global\s*:\s*(\d+)\s*%/);
      if (g && res.global === null) res.global = +g[1];
      var h = l.match(/^##\s+(\d+)\.\s+(.*?)\s*\((\d+)\s*%\)\s*$/);
      if (h) {
        etape = { num: +h[1], nom: h[2], pct: Math.min(100, +h[3]), points: [] };
        res.etapes.push(etape);
        continue;
      }
      if (/^#{1,2}\s/.test(l) || /^---\s*$/.test(l)) { etape = null; continue; }
      var p = etape && l.match(/^\s*[-*]\s+(✅|🔧|⏳|❌)\s*(.*)$/u);
      if (p) {
        var t = nettoyer(p[2]);
        if (t) etape.points.push({ statut: STATUTS[p[1]], texte: t });
      }
    }
    return res;
  }

  /* ---------- Lecture du CHANGELOG ---------- */

  var IMAGE = /!\[([^\]]*)\]\(([^)\s]+)\)/g;

  function lireNouveautes(md) {
    var jours = [];
    var jour = null;
    var dernier = null;
    md.split(/\r?\n/).forEach(function (l) {
      var h = l.match(/^##\s+(.*)$/);
      if (h) { jour = { titre: h[1].trim(), points: [] }; jours.push(jour); dernier = null; return; }
      if (!jour) return;
      var p = l.match(/^\s*[-*]\s+(.*)$/);
      var images = [];
      var reste = (p ? p[1] : l).replace(IMAGE, function (_, alt, url) {
        var src = lienSur(url);
        if (src) images.push({ alt: alt, src: src });
        return "";
      }).trim();
      if (p) {
        var texte = nettoyer(reste);
        if (!texte && !images.length) { dernier = null; return; }
        dernier = decouper(texte);
        dernier.images = images;
        jour.points.push(dernier);
      } else if (dernier && images.length) {
        // Image sur sa propre ligne, sous une nouveauté.
        dernier.images = dernier.images.concat(images);
      }
    });
    return jours.filter(function (j) { return j.points.length; });
  }

  function decouper(texte) {
    var point = { titre: "", texte: texte, etiquette: "", teste: /test[ée]s? en jeu|test[ée] avec/i.test(texte) };
    var b = texte.match(/^\*\*(.+?)\*\*\s*[:：]?\s*(.*)$/);
    if (b) { point.titre = b[1]; point.texte = b[2].charAt(0).toUpperCase() + b[2].slice(1); return point; }
    var e = texte.match(/^([A-ZÀ-Ý][\w\sÀ-ÿ'’0-9]{1,24}?)\s:\s+(.*)$/);
    if (e) { point.etiquette = e[1]; point.texte = e[2]; }
    return point;
  }

  /* ---------- Affichage ---------- */

  function el(tag, classe, html) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  function afficherAccueil(rm, jours) {
    if (rm.intro) document.getElementById("intro").innerHTML = enLigne(nettoyer(rm.intro));
    var pct = rm.global !== null ? rm.global : moyenne(rm.etapes);
    var jauge = document.getElementById("jauge");
    jauge.setAttribute("aria-label", "Avancement global : " + pct + " %");
    // La jauge se remplit et le nombre compte en même temps (même durée, même courbe).
    setTimeout(function () {
      jauge.style.setProperty("--p", pct);
      compter(document.getElementById("global"), pct, " %", 1600);
    }, ANIM ? 450 : 0);

    if (jours.length) {
      var maj = document.getElementById("maj");
      maj.innerHTML = '<i class="point-vivant"></i>Dernière nouveauté : <b>' + echapper(jours[0].titre) + "</b>";
      maj.hidden = false;
    }

    var compte = { fait: 0, encours: 0, afaire: 0 };
    rm.etapes.forEach(function (e) {
      e.points.forEach(function (p) { if (compte[p.statut.cle] !== undefined) compte[p.statut.cle]++; });
    });
    var nb = jours.reduce(function (s, j) { return s + j.points.length; }, 0);
    var chiffres = [
      [rm.etapes.length, "étapes"],
      [compte.fait, "points faits et testés"],
      [compte.encours, "en cours"],
      [nb, "nouveautés publiées"]
    ];
    var ul = document.getElementById("chiffres");
    chiffres.forEach(function (c) {
      var li = el("li", "", "<strong>" + c[0] + "</strong><span>" + c[1] + "</span>");
      li.dataset.revele = "";
      li.dataset.compte = c[0];
      ul.appendChild(li);
    });
  }

  function moyenne(etapes) {
    if (!etapes.length) return 0;
    return Math.round(etapes.reduce(function (s, e) { return s + e.pct; }, 0) / etapes.length);
  }

  function afficherRoute(rm) {
    var ol = document.getElementById("route");
    ol.innerHTML = "";
    if (!rm.etapes.length) { ol.appendChild(el("li", "chargement", "La feuille de route est vide pour l'instant.")); return; }
    rm.etapes.forEach(function (e) {
      var li = el("li", "etape" + (e.pct >= 100 ? " finie" : ""));
      // --p part de 0 et monte jusqu'au vrai pourcentage quand l'étape apparaît à l'écran.
      li.dataset.revele = "";
      li.dataset.pct = e.pct;
      li.style.setProperty("--p", ANIM ? 0 : e.pct);
      var palier = e.pct >= 100 ? "Terminé" : e.pct >= 70 ? "Presque" : e.pct >= 30 ? "En route" : "Au départ";
      li.innerHTML =
        '<div class="noeud" aria-hidden="true">' + e.num + "</div>" +
        '<article class="carte">' +
          '<header><h3><span class="num">Étape ' + e.num + "</span>" + enLigne(e.nom) + "</h3>" +
          '<p class="pct"><strong>' + e.pct + ' %</strong><span>' + palier + "</span></p></header>" +
          '<div class="barre-pct" role="progressbar" aria-label="' + echapper(texteBrut(e.nom)) +
            '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + e.pct + '"><i></i></div>' +
        "</article>";
      var ul = el("ul", "points");
      e.points.forEach(function (p) {
        var item = el("li", "point " + p.statut.cle);
        item.dataset.statut = p.statut.cle;
        item.innerHTML = '<i class="pastille ' + p.statut.cle + '" title="' + p.statut.texte + '"></i>' +
          '<span class="visuel-cache">' + p.statut.texte + " : </span><span>" + enLigne(p.texte) + "</span>";
        ul.appendChild(item);
      });
      li.querySelector(".carte").appendChild(ul);
      ol.appendChild(li);
    });
  }

  function brancherFiltres() {
    var boutons = document.querySelectorAll(".filtre");
    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        boutons.forEach(function (x) { x.classList.toggle("actif", x === b); x.setAttribute("aria-pressed", x === b); });
        var f = b.dataset.filtre;
        document.querySelectorAll(".etape").forEach(function (etape) {
          var visibles = 0;
          etape.querySelectorAll(".point").forEach(function (p) {
            var montre = f === "tout" || p.dataset.statut === f;
            if (montre && p.hidden) { p.classList.remove("apparait"); void p.offsetWidth; p.classList.add("apparait"); }
            p.hidden = !montre;
            if (montre) visibles++;
          });
          etape.classList.toggle("vide", visibles === 0);
        });
      });
    });
  }

  function afficherJournal(jours) {
    var box = document.getElementById("journal");
    box.innerHTML = "";
    if (!jours.length) { box.appendChild(el("p", "chargement", "Pas encore de nouveautés.")); return; }
    jours.forEach(function (j, i) {
      var jour = el("section", "jour");
      jour.dataset.revele = "";
      if (i >= JOURS_VISIBLES) jour.hidden = true;
      var date = j.titre.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(?:\((.*)\))?/);
      var tete = date
        ? '<span class="jj">' + date[1] + '</span><span class="mm">' + MOIS[+date[2] - 1] + " " + date[3] + "</span>" +
          (date[4] ? '<span class="moment">' + echapper(date[4]) + "</span>" : "")
        : '<span class="mm">' + echapper(j.titre) + "</span>";
      jour.appendChild(el("h3", "date", tete));
      var liste = el("div", "cartes");
      j.points.forEach(function (p) { liste.appendChild(carteNouveaute(p)); });
      jour.appendChild(liste);
      box.appendChild(jour);
    });
    var plus = document.getElementById("voir-plus");
    if (jours.length > JOURS_VISIBLES) {
      plus.hidden = false;
      plus.textContent = "Voir les " + (jours.length - JOURS_VISIBLES) + " jours précédents";
      plus.addEventListener("click", function () {
        box.querySelectorAll(".jour[hidden]").forEach(function (j) { j.hidden = false; });
        plus.hidden = true;
      });
    }
  }

  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  function carteNouveaute(p) {
    var phare = !!p.titre;
    var c = el("article", "nouveaute" + (phare ? " phare" : ""));
    var corps = el("div", "corps");
    var badges = "";
    if (p.etiquette) badges += '<span class="etiquette">' + echapper(p.etiquette) + "</span>";
    if (p.teste) badges += '<span class="teste">Testé en jeu</span>';
    if (badges) corps.appendChild(el("p", "badges", badges));
    if (phare) corps.appendChild(el("h4", "", enLigne(p.titre)));
    if (p.texte) corps.appendChild(el("p", "texte", enLigne(p.texte)));
    c.appendChild(corps);

    if (p.images.length) {
      var fig = el("div", "vignettes");
      p.images.forEach(function (img) { fig.appendChild(vignette(img, p.titre || texteBrut(p.texte))); });
      c.appendChild(fig);
      c.classList.add("avec-image");
    } else if (phare) {
      c.appendChild(el("div", "emplacement", '<span aria-hidden="true">◫</span><small>Capture à venir</small>'));
    }
    return c;
  }

  function vignette(img, legende) {
    var b = el("button", "vignette");
    b.type = "button";
    var i = new Image();
    i.loading = "lazy";
    i.src = img.src;
    i.alt = img.alt || legende;
    i.onerror = function () { b.replaceWith(el("div", "emplacement", '<span aria-hidden="true">◫</span><small>Capture à venir</small>')); };
    b.appendChild(i);
    b.addEventListener("click", function () { ouvrir(img.src, img.alt || legende); });
    return b;
  }

  function afficherGalerie(jours) {
    var box = document.getElementById("galerie");
    var images = [];
    jours.forEach(function (j) {
      j.points.forEach(function (p) {
        p.images.forEach(function (img) { images.push({ img: img, legende: p.titre || texteBrut(p.texte), jour: j.titre }); });
      });
    });
    if (!images.length) {
      ["La console F8", "Le monde vide", "Le launcher"].forEach(function (nom) {
        var attente = el("div", "cadre attente",
          '<div class="cadre-image"><span aria-hidden="true">◫</span></div><p><b>' + nom + "</b><small>Capture bientôt</small></p>");
        attente.dataset.revele = "";
        box.appendChild(attente);
      });
      return;
    }
    images.forEach(function (x) {
      var f = el("figure", "cadre");
      f.dataset.revele = "";
      var v = vignette(x.img, x.legende);
      v.classList.add("cadre-image");
      f.appendChild(v);
      f.appendChild(el("figcaption", "", "<b>" + enLigne(x.img.alt || x.legende) + "</b><small>" + echapper(x.jour) + "</small>"));
      box.appendChild(f);
    });
  }

  /* ---------- Visionneuse ---------- */

  var dlg = document.getElementById("visionneuse");
  function ouvrir(src, texte) {
    document.getElementById("visionneuse-img").src = src;
    document.getElementById("visionneuse-img").alt = texte;
    document.getElementById("visionneuse-texte").textContent = texte;
    if (dlg.showModal) dlg.showModal(); else window.open(src, "_blank");
  }
  document.getElementById("fermer").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Mouvement ---------- */

  // Même courbe que le CSS (--ease-out-expo) : départ vif, arrivée douce.
  function easeOutExpo(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }

  // Fait défiler un nombre de 0 jusqu'à sa valeur.
  function compter(noeud, cible, suffixe, duree) {
    suffixe = suffixe || "";
    if (!ANIM) { noeud.textContent = cible + suffixe; return; }
    var debut = null;
    function pas(t) {
      if (debut === null) debut = t;
      var x = Math.min(1, (t - debut) / duree);
      noeud.textContent = Math.round(cible * easeOutExpo(x)) + suffixe;
      if (x < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
    // Onglet en arrière-plan : le navigateur peut mettre les images en pause, on pose la vraie valeur quand même.
    setTimeout(function () { noeud.textContent = cible + suffixe; }, duree + 150);
  }

  // Ce qui arrive à l'écran apparaît en douceur, en léger décalé quand plusieurs arrivent ensemble.
  function reveler(noeud, rang) {
    noeud.style.setProperty("--i", Math.min(rang, 6));
    noeud.classList.add("vu");
    if (noeud.dataset.pct) noeud.style.setProperty("--p", noeud.dataset.pct);
    if (noeud.dataset.compte) compter(noeud.querySelector("strong"), +noeud.dataset.compte, "", 1400);
  }

  function animer() {
    var cibles = document.querySelectorAll("[data-revele]");
    if (!ANIM || !("IntersectionObserver" in window)) {
      cibles.forEach(function (n) { n.classList.add("vu"); if (n.dataset.pct) n.style.setProperty("--p", n.dataset.pct); });
    } else {
      var obs = new IntersectionObserver(function (entrees) {
        var rang = 0;
        entrees.forEach(function (e) {
          if (!e.isIntersecting) return;
          reveler(e.target, rang++);
          obs.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      cibles.forEach(function (n) { obs.observe(n); });
    }
    suivreSections();
    if (ANIM) parallaxe();
  }

  // Le menu du haut montre la section où l'on se trouve, et la barre se fonce en défilant.
  function suivreSections() {
    var barre = document.querySelector(".barre");
    var liens = {};
    document.querySelectorAll(".barre nav a").forEach(function (a) { liens[a.getAttribute("href").slice(1)] = a; });
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) {
          if (!e.isIntersecting || !liens[e.target.id]) return;
          Object.keys(liens).forEach(function (id) { liens[id].classList.toggle("actif", id === e.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main > section[id]").forEach(function (s) { obs.observe(s); });
    }
    var ombre = function () { barre.classList.toggle("defile", window.scrollY > 12); };
    window.addEventListener("scroll", ombre, { passive: true });
    ombre();
  }

  // Le décor de l'accueil glisse un peu moins vite que la page : effet de profondeur.
  function parallaxe() {
    var fond = document.querySelector(".accueil-fond");
    var hauteur = fond.parentElement.offsetHeight;
    var prevu = false;
    window.addEventListener("scroll", function () {
      if (prevu) return;
      prevu = true;
      requestAnimationFrame(function () {
        prevu = false;
        var y = window.scrollY;
        if (y < hauteur) fond.style.transform = "translate3d(0," + (y * 0.3).toFixed(1) + "px,0)";
      });
    }, { passive: true });
  }

  /* ---------- Démarrage ---------- */

  function lire(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(url + " : " + r.status);
      return r.text();
    });
  }

  Promise.all([lire(SOURCES.roadmap), lire(SOURCES.nouveautes).catch(function () { return ""; })])
    .then(function (md) {
      var rm = lireRoadmap(md[0]);
      var jours = lireNouveautes(md[1]);
      afficherAccueil(rm, jours);
      afficherRoute(rm);
      brancherFiltres();
      afficherJournal(jours);
      afficherGalerie(jours);
      animer();
    })
    .catch(function () {
      document.getElementById("route").innerHTML =
        '<li class="chargement">Impossible de lire la feuille de route. Ouvre le site depuis GitHub Pages ou avec <code>site/apercu.ps1</code>.</li>';
      document.getElementById("journal").innerHTML = "";
    });
})();
