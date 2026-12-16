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
  // Lien d'invitation Discord affiché en haut à droite (vide = bouton caché). Jamais le webhook !
  var DISCORD_INVITE = "https://discord.gg/reversevi";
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

  /* ---------- Outils d'affichage ---------- */

  function el(tag, classe, html) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var MOIS_COURT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  function court(md) {
    var t = texteBrut(md).trim();
    var a = t.match(/^([^:]{1,20})\s:\s(.+)$/);
    if (a) t = a[2];
    t = t.split(/[.;](?:\s|$)|\s\(/)[0].trim();
    if (t.length > 82) t = t.slice(0, t.lastIndexOf(" ", 78)) + "…";
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function pluriel(n, un, plusieurs) { return n + " " + (n > 1 ? plusieurs : un); }

  /* ---------- Images d'ambiance ----------
   * Par défaut : des morceaux variés de la bannière du launcher.
   * Si tu mets tes propres captures du jeu dans site/images/ambiance/ (1.jpg, 2.jpg … 8.jpg),
   * elles sont utilisées à la place, partout : mosaïque, nouveautés sans capture, galerie.
   */
  var DECOUPES = [
    { taille: "420% auto", pos: "76% 18%" },   // la fille en costume
    { taille: "260% auto", pos: "2% 100%" },   // les voitures
    { taille: "500% auto", pos: "14% 0%" },    // le perso de gauche
    { taille: "240% auto", pos: "100% 100%" }, // la rue, la nuit
    { taille: "400% auto", pos: "0% 72%" },    // les immeubles
    { taille: "620% auto", pos: "31% 22%" },   // les tours de la ville
    { taille: "420% auto", pos: "100% 88%" },  // la montre et le gobelet
    { taille: "380% auto", pos: "60% 100%" }   // le carrefour
  ];
  var photos = [];
  var rangImage = 3; // les 3 premières images sont déjà dans la mosaïque

  // On cherche 1.jpg, puis 2.jpg… et on s'arrête à la première qui manque.
  function chercherAmbiances() {
    return new Promise(function (fini) {
      (function essai(i) {
        if (i > 8) return fini();
        var src = "images/ambiance/" + i + ".jpg";
        var img = new Image();
        img.onload = function () { photos.push(src); essai(i + 1); };
        img.onerror = function () { fini(); };
        img.src = src;
      })(1);
    });
  }

  // Habille un élément avec l'image suivante : une capture à toi si tu en as mis, sinon un morceau de bannière.
  function habiller(n, rang) {
    var i = rang === undefined ? rangImage++ : rang;
    if (photos.length) {
      n.classList.add("photo");
      n.style.backgroundImage = 'url("' + photos[i % photos.length] + '")';
    } else {
      var d = DECOUPES[i % DECOUPES.length];
      n.style.backgroundSize = d.taille;
      n.style.backgroundPosition = d.pos;
    }
  }

  function habillerMosaique() {
    if (!photos.length) return; // les découpes de la mosaïque sont déjà dans le CSS
    document.querySelectorAll("[data-ambiance]").forEach(function (c) {
      c.removeAttribute("style");
      c.classList.add("photo");
      c.style.backgroundImage = 'url("' + photos[(+c.dataset.ambiance - 1) % photos.length] + '")';
    });
  }

  /* ---------- La une ---------- */

  function afficherUne(rm, jours) {
    var pct = rm.global !== null ? rm.global : moyenne(rm.etapes);
    var phrase = pct >= 100 ? "Le serveur est <em>prêt</em>." :
      pct >= 75 ? "Le serveur est <em>presque</em> prêt." :
      pct >= 45 && pct <= 55 ? "Le serveur est prêt à <em>moitié</em>." :
      pct > 55 ? "Plus de la <em>moitié</em> est faite." : "Le serveur <em>prend forme</em>.";
    document.getElementById("phrase").innerHTML = phrase;
    var barre = document.getElementById("barre-globale");
    barre.dataset.cible = pct;
    barre.setAttribute("role", "progressbar");
    barre.setAttribute("aria-label", "Avancement global");
    barre.setAttribute("aria-valuenow", pct);
    if (!ANIM) barre.style.setProperty("--p", pct);
    document.getElementById("global").dataset.cible = pct;

    var maj = rm.etapes.length + " étapes jusqu'à l'ouverture, dans l'esprit de FiveM.";
    if (jours.length) maj += " Mis à jour le " + dateLongue(jours[0].titre) + ".";
    document.getElementById("maj").textContent = maj;

    if (DISCORD_INVITE) {
      var d = document.getElementById("discord");
      d.href = DISCORD_INVITE;
      d.hidden = false;
      var h = document.getElementById("discord-hero");
      h.href = DISCORD_INVITE;
      h.hidden = false;
    }
  }

  function dateLongue(titre) {
    var d = titre.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(?:\((.*)\))?/);
    if (!d) return titre;
    return (+d[1]) + " " + MOIS[+d[2] - 1] + (d[4] ? ", " + d[4] : "");
  }

  function moyenne(etapes) {
    if (!etapes.length) return 0;
    return Math.round(etapes.reduce(function (s, e) { return s + e.pct; }, 0) / etapes.length);
  }

  function afficherColonnes(rm) {
    var tous = [];
    rm.etapes.forEach(function (e) { e.points.forEach(function (p) { tous.push({ etape: e, p: p }); }); });
    var parStatut = function (cle) { return tous.filter(function (x) { return x.p.statut.cle === cle; }); };

    var meilleures = rm.etapes.slice().sort(function (a, b) { return b.pct - a.pct || a.num - b.num; }).slice(0, 3);
    remplir("l-fait", meilleures.map(function (e) { return enLigne(e.nom) + "<small>Étape " + e.num + " · " + e.pct + " %</small>"; }));
    document.getElementById("n-fait").textContent = pluriel(parStatut("fait").length, "point testé en jeu", "points testés en jeu");

    var encours = parStatut("encours");
    remplir("l-encours", encours.slice(0, 3).map(function (x) { return echapper(court(x.p.texte)) + "<small>Étape " + x.etape.num + "</small>"; }));
    document.getElementById("n-encours").textContent = pluriel(encours.length, "chantier ouvert", "chantiers ouverts");

    var afaire = parStatut("afaire");
    remplir("l-afaire", afaire.slice(0, 3).map(function (x) { return echapper(court(x.p.texte)) + "<small>Étape " + x.etape.num + "</small>"; }));
    document.getElementById("n-afaire").textContent = pluriel(afaire.length, "point à venir", "points à venir");
  }

  function remplir(id, lignes) {
    var ol = document.getElementById(id);
    lignes.forEach(function (h) { ol.appendChild(el("li", "", "<span>" + h + "</span>")); });
  }

  /* ---------- Les étapes ---------- */

  function afficherEtapes(rm) {
    var ol = document.getElementById("etapes");
    ol.innerHTML = "";
    if (!rm.etapes.length) { ol.appendChild(el("li", "attente", "La feuille de route est vide pour l'instant.")); return; }
    rm.etapes.forEach(function (e) {
      var li = el("li", "etape" + (e.pct >= 100 ? " finie" : ""));
      li.dataset.revele = "";
      li.dataset.pct = e.pct;
      li.style.setProperty("--p", ANIM ? 0 : e.pct);
      var n = { fait: 0, encours: 0, afaire: 0 };
      e.points.forEach(function (p) { if (n[p.statut.cle] !== undefined) n[p.statut.cle]++; });
      var resume = [n.fait && n.fait + " fait", n.encours && n.encours + " en cours", n.afaire && n.afaire + " à faire"].filter(Boolean).join(" · ");
      li.innerHTML =
        "<details><summary>" +
          '<span class="num">' + String(e.num).padStart(2, "0") + "</span>" +
          '<span class="nom">' + enLigne(e.nom) + "<small>" + resume + "</small></span>" +
          '<span class="barre" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + e.pct + '"><i></i></span>' +
          '<span class="val">' + e.pct + " %</span>" +
        "</summary><ul></ul></details>";
      var ul = li.querySelector("ul");
      e.points.forEach(function (p) {
        var item = el("li", "point " + p.statut.cle);
        item.dataset.statut = p.statut.cle;
        item.innerHTML = '<span class="statut ' + p.statut.cle + '">' + p.statut.texte.replace(" et testé", "") + "</span><span>" + enLigne(p.texte) + "</span>";
        ul.appendChild(item);
      });
      ol.appendChild(li);
    });
  }

  function filtrer(f) {
    document.querySelectorAll(".filtre").forEach(function (x) {
      var actif = x.dataset.filtre === f;
      x.classList.toggle("actif", actif);
      x.setAttribute("aria-pressed", actif);
    });
    document.querySelectorAll(".etape").forEach(function (etape) {
      var visibles = 0;
      etape.querySelectorAll(".point").forEach(function (p) {
        var montre = f === "tout" || p.dataset.statut === f;
        if (montre && p.hidden) { p.classList.remove("apparait"); void p.offsetWidth; p.classList.add("apparait"); }
        p.hidden = !montre;
        if (montre) visibles++;
      });
      etape.classList.toggle("vide", visibles === 0);
      etape.querySelector("details").open = f !== "tout" && visibles > 0;
    });
  }

  function brancherFiltres() {
    document.querySelectorAll("[data-filtre]").forEach(function (b) {
      b.addEventListener("click", function () { filtrer(b.dataset.filtre); });
    });
  }

  /* ---------- Nouveautés ---------- */

  function afficherJournal(jours) {
    var box = document.getElementById("journal");
    box.innerHTML = "";
    if (!jours.length) { box.appendChild(el("p", "attente", "Pas encore de nouveautés.")); return; }
    var d0 = jours[0].titre.match(/^(\d{1,2})\/(\d{1,2})/);
    if (d0) document.getElementById("t-date").textContent = "/ " + (+d0[1]) + " " + MOIS_COURT[+d0[2] - 1];

    jours.forEach(function (j, i) {
      var jour = el("section", "jour");
      jour.dataset.revele = "";
      if (i >= JOURS_VISIBLES) jour.hidden = true;
      var d = j.titre.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(?:\((.*)\))?/);
      jour.appendChild(el("h3", "titre", d
        ? (+d[1]) + " " + MOIS[+d[2] - 1] + (d[4] ? " <small>" + echapper(d[4]) + "</small>" : "")
        : echapper(j.titre)));

      var phares = j.points.filter(function (p) { return p.titre || p.images.length; });
      var breves = j.points.filter(function (p) { return !p.titre && !p.images.length; });
      if (phares.length) {
        var grille = el("div", "grille" + (phares.length === 1 ? " n1" : phares.length === 2 ? " n2" : ""));
        phares.forEach(function (p) { grille.appendChild(article(p, j)); });
        jour.appendChild(grille);
      }
      if (breves.length) {
        var ul = el("ul", "breves");
        breves.forEach(function (p) {
          ul.appendChild(el("li", "", "<span>" + (p.etiquette ? "<b>" + echapper(p.etiquette) + " :</b> " : "") +
            enLigne(p.texte) + (p.teste ? ' <span class="tampon">Testé en jeu</span>' : "") + "</span>"));
        });
        jour.appendChild(ul);
      }
      box.appendChild(jour);
    });

    var plus = document.getElementById("voir-plus");
    if (jours.length > JOURS_VISIBLES) {
      plus.hidden = false;
      plus.textContent = "Voir les " + (jours.length - JOURS_VISIBLES) + " jours d'avant";
      plus.addEventListener("click", function () {
        box.querySelectorAll(".jour[hidden]").forEach(function (x) { x.hidden = false; });
        plus.hidden = true;
      });
    }
  }

  function article(p, jour) {
    var a = el("article", "article");
    var vue = el("div", "vue");
    var titre = p.titre || court(p.texte);
    if (p.images.length) {
      vue.classList.add("photo");
      vue.style.backgroundImage = 'url("' + p.images[0].src + '")';
      var z = el("button", "zoom");
      z.type = "button";
      z.setAttribute("aria-label", "Voir la capture en grand : " + titre);
      z.addEventListener("click", function () { ouvrir(p.images[0].src, p.images[0].alt || titre); });
      a.appendChild(z);
    } else {
      habiller(vue);
      a.appendChild(el("span", "capture-tag", "Capture à venir"));
    }
    a.appendChild(vue);

    var d = jour.titre.match(/\((.*)\)/);
    var t = el("div", "t");
    var meta = [d ? d[1] : "", p.teste ? "testé en jeu" : ""].filter(Boolean).join(" · ");
    if (meta) t.appendChild(el("small", "", echapper(meta)));
    t.appendChild(el("h4", "", enLigne(titre)));
    if (p.titre && p.texte) {
      t.appendChild(el("p", "lire", enLigne(p.texte)));
      if (texteBrut(p.texte).length > 180) {
        var b = el("button", "suite-lecture", "Lire la suite");
        b.type = "button";
        b.addEventListener("click", function () {
          b.textContent = a.classList.toggle("ouvert") ? "Réduire" : "Lire la suite";
        });
        t.appendChild(b);
      }
    }
    a.appendChild(t);
    return a;
  }

  /* ---------- Galerie ---------- */

  function afficherGalerie(jours) {
    var box = document.getElementById("galerie");
    var images = [];
    jours.forEach(function (j) {
      j.points.forEach(function (p) {
        p.images.forEach(function (img) { images.push({ src: img.src, titre: img.alt || p.titre || court(p.texte), jour: dateLongue(j.titre) }); });
      });
    });
    if (!images.length) {
      ["La console F8", "Le monde vide", "Le launcher"].forEach(function (nom, i) {
        var f = el("figure", "cadre-img");
        f.dataset.revele = "";
        var v = el("div", "vue");
        habiller(v, i + 3);
        f.appendChild(v);
        f.appendChild(el("figcaption", "", "<small>Capture à venir</small><b>" + nom + "</b>"));
        box.appendChild(f);
      });
      return;
    }
    images.forEach(function (x) {
      var f = el("figure", "cadre-img");
      f.dataset.revele = "";
      var v = el("div", "vue photo");
      v.style.backgroundImage = 'url("' + x.src + '")';
      var z = el("button", "zoom");
      z.type = "button";
      z.setAttribute("aria-label", "Voir en grand : " + x.titre);
      z.addEventListener("click", function () { ouvrir(x.src, x.titre); });
      f.appendChild(v);
      f.appendChild(z);
      f.appendChild(el("figcaption", "", "<small>" + echapper(x.jour) + "</small><b>" + enLigne(x.titre) + "</b>"));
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

  function easeOutExpo(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }

  function compter(noeud, cible, duree) {
    if (!ANIM) { noeud.textContent = cible; return; }
    var debut = null;
    function pas(t) {
      if (debut === null) debut = t;
      var x = Math.min(1, (t - debut) / duree);
      noeud.textContent = Math.round(cible * easeOutExpo(x));
      if (x < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
    setTimeout(function () { noeud.textContent = cible; }, duree + 150);
  }

  function animer() {
    var montrer = function (n, rang) {
      n.style.setProperty("--i", Math.min(rang, 6));
      n.classList.add("vu");
      if (n.dataset.pct) n.style.setProperty("--p", n.dataset.pct);
      // La une : le grand chiffre compte et la barre se remplit ensemble.
      if (n.classList.contains("une")) {
        var b = document.getElementById("barre-globale");
        b.style.setProperty("--p", b.dataset.cible || 0);
        var g = document.getElementById("global");
        compter(g, +(g.dataset.cible || 0), 1400);
      }
    };
    var cibles = document.querySelectorAll("[data-revele]");
    if (!ANIM || !("IntersectionObserver" in window)) {
      cibles.forEach(function (n) { montrer(n, 0); });
    } else {
      var obs = new IntersectionObserver(function (entrees) {
        var rang = 0;
        entrees.forEach(function (e) {
          if (!e.isIntersecting) return;
          montrer(e.target, rang++);
          obs.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });
      cibles.forEach(function (n) { obs.observe(n); });
    }
    suivreSections();
  }

  function suivreSections() {
    if (!("IntersectionObserver" in window)) return;
    var liens = {};
    document.querySelectorAll(".liens a[href^='#']").forEach(function (a) { liens[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(liens).forEach(function (id) { liens[id].classList.toggle("actif", id === e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > [id]").forEach(function (s) { obs.observe(s); });
  }

  /* ---------- Démarrage ---------- */

  function lire(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(url + " : " + r.status);
      return r.text();
    });
  }

  Promise.all([lire(SOURCES.roadmap), lire(SOURCES.nouveautes).catch(function () { return ""; }), chercherAmbiances()])
    .then(function (r) {
      var rm = lireRoadmap(r[0]);
      var jours = lireNouveautes(r[1]);
      habillerMosaique();
      afficherUne(rm, jours);
      afficherColonnes(rm);
      afficherEtapes(rm);
      brancherFiltres();
      afficherJournal(jours);
      afficherGalerie(jours);
      animer();
    })
    .catch(function () {
      document.getElementById("etapes").innerHTML =
        '<li class="attente">Impossible de lire la feuille de route. Ouvre le site depuis GitHub Pages ou avec <code>site/apercu.ps1</code>.</li>';
      document.getElementById("journal").innerHTML = "";
      animer();
    });
})();
