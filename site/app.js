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

  /* ---------- Chrono depuis le début du développement ---------- */
  // Premier prototype : le 14 décembre 2026 vers midi (heure de Paris).
  var DEBUT_PROJET = new Date("2026-12-14T12:00:00+01:00");
  (function () {
    var box = document.getElementById("chrono");
    if (!box) return;
    function deux(n) { return (n < 10 ? "0" : "") + n; }
    function bloc(n, unite) { return "<b>" + n + "</b><small>" + unite + "</small>"; }
    function tic() {
      var s = Math.max(0, Math.floor((Date.now() - DEBUT_PROJET.getTime()) / 1000));
      var j = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
      box.innerHTML = bloc(j, j > 1 ? "jours" : "jour") + bloc(deux(h), "h") + bloc(deux(m), "min") + bloc(deux(s % 60), "s");
    }
    tic();
    box.parentNode.hidden = false;
    setInterval(tic, 1000);
  })();
  // Liens de don, section « Soutenir ». Colle ton lien entre les guillemets : le bouton apparaît tout seul.
  // Laisse vide ce que tu n'utilises pas. (Jamais de numéro de compte ni d'IBAN ici : le site est public.)
  var DONS = [
    { nom: "Buy Me a Coffee", detail: "buymeacoffee.com/scrappy.dev", url: "https://buymeacoffee.com/scrappy.dev" }
  ];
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
    // Les nouveautés peuvent commencer par un statut (✅ 🔧 ⏳ ❌) : il ne sert à rien sur le site.
    texte = texte.replace(/^(?:\u2705|\uD83D\uDD27|\u23F3|\u274C)\uFE0F?\s*/, "");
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

  /* ---------- Cartes sans image ----------
   * Tant qu'une nouveauté n'a pas de vraie capture, sa carte est en couleur unie,
   * avec en grand le mot-clé du sujet (F8, Joueurs, Réseau…), comme une affiche.
   * Dès qu'une capture est ajoutée dans le CHANGELOG, elle prend la place.
   */
  var MOTS = [
    [/entites/i, "Entités"], [/\bF8\b/, "F8"], [/\bF4\b/, "F4"], [/\bF10\b/, "F10"], [/noclip/i, "Noclip"],
    [/resource monitor|resmon/i, "Resmon"], [/state bags?/i, "State bags"], [/\bkvp\b/i, "KVP"],
    [/shaders?|shadder/i, "Shaders"], [/launcher/i, "Launcher"], [/\blua\b/i, "Lua"], [/\bchat\b/i, "Chat"],
    [/jason|lucia|personnage/i, "Persos"], [/licence|dossiers? des joueurs|joueur/i, "Joueurs"],
    [/carte|lieux|intérieur/i, "Carte"], [/argent|métier/i, "Argent"], [/inventaire/i, "Inventaire"],
    [/réseau|connexion/i, "Réseau"], [/sauvegarde/i, "Sauvegarde"], [/serveur/i, "Serveur"],
    [/événements|scripts/i, "Scripts"], [/admin/i, "Admin"], [/échap|menu pause/i, "Échap"],
    [/chargement/i, "Chargement"], [/image|graphi/i, "Image"], [/monde|véhicule/i, "Monde"],
    [/réglages/i, "Réglages"], [/manuel/i, "Manuel"], [/aides? d.interaction/i, "Aides"]
  ];
  var TEINTES = ["t-violet", "t-rose", "t-orange", "t-encre", "t-papier"];
  var rangTeinte = 0;

  function motCle(titre, texte) {
    var mot = "";
    [titre, texte].some(function (t) {
      return t && MOTS.some(function (m) { if (m[0].test(t)) { mot = m[1]; return true; } return false; });
    });
    return mot;
  }

  /* ---------- La une ---------- */

  /* ---------- Chiffres de l'accueil ---------- */

  function afficherChiffres(rm, jours, pct) {
    var tous = [], faits = 0;
    rm.etapes.forEach(function (e) { e.points.forEach(function (p) { tous.push(p); if (p.statut.cle === "fait") faits++; }); });
    document.getElementById("c-pct").textContent = pct;
    document.getElementById("c-fait").textContent = faits + " / " + tous.length;
    document.getElementById("c-etapes").textContent = rm.etapes.length;
    document.getElementById("t-avancement").textContent = "Les " + rm.etapes.length + " étapes";
    document.getElementById("c-maj").textContent = jours.length ? dateLongue(jours[0].titre).replace(/,.*$/, "") : "–";
  }

  /* ---------- Soutenir ---------- */

  function afficherDons() {
    var box = document.getElementById("don-boutons");
    var actifs = DONS.filter(function (d) { return /^https:\/\//.test(d.url); });
    actifs.forEach(function (d, i) {
      var a = el("a", "don-bouton" + (i === 0 ? " principal" : ""), "<b>" + echapper(d.nom) + "</b><small>" + echapper(d.detail) + "</small>");
      a.href = d.url;
      a.target = "_blank";
      a.rel = "noopener";
      box.appendChild(a);
    });
    if (!actifs.length) {
      document.getElementById("don-note").textContent = "La page de don ouvre très bientôt. En attendant, passe sur le Discord : c'est déjà un vrai coup de main.";
      var a = el("a", "don-bouton principal", "<b>Rejoindre le Discord</b><small>discord.gg/reversevi</small>");
      a.href = DISCORD_INVITE;
      a.target = "_blank";
      a.rel = "noopener";
      box.appendChild(a);
    }
  }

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
    afficherChiffres(rm, jours, pct);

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

    var derniere = cleDate(jours[0].titre);
    jours.forEach(function (j, i) {
      var jour = el("section", "jour");
      jour.id = "jour-" + i;
      jour.dataset.revele = "";
      if (i >= JOURS_VISIBLES) jour.hidden = true;
      var d = j.titre.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(?:\((.*)\))?/);
      jour.appendChild(el("h3", "titre", d
        ? (+d[1]) + " " + MOIS[+d[2] - 1] + (d[4] ? " <small>" + echapper(d[4]) + "</small>" : "")
        : echapper(j.titre)));
      if (derniere && cleDate(j.titre) === derniere) jour.querySelector("h3").insertAdjacentHTML("beforeend", ' <span class="neuf">Nouveau</span>');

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

    afficherReperes(jours, derniere);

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

  // Une puce par jour en haut des nouveautés : on saute directement au jour voulu.
  function afficherReperes(jours, derniere) {
    var nav = document.getElementById("reperes");
    var vus = {};
    jours.forEach(function (j, i) {
      var c = cleDate(j.titre);
      if (!c) return;
      if (!vus[c]) {
        vus[c] = { i: i, n: 0 };
        var a = el("a", "puce" + (c === derniere ? " actif" : ""));
        a.href = "#jour-" + i;
        a.dataset.cle = c;
        nav.appendChild(a);
      }
      vus[c].n += j.points.length;
    });
    nav.querySelectorAll("a").forEach(function (a) {
      var c = +a.dataset.cle;
      a.innerHTML = echapper((c % 100) + " " + MOIS_COURT[Math.floor(c / 100) % 100 - 1]) + " <span>" + vus[c].n + "</span>";
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var cible = document.getElementById("jour-" + vus[c].i);
        // Les jours plus anciens sont repliés : on les déplie jusqu'à celui-là.
        document.querySelectorAll("#journal .jour").forEach(function (x, k) { if (k <= vus[c].i) x.hidden = false; });
        if (!document.querySelector("#journal .jour[hidden]")) document.getElementById("voir-plus").hidden = true;
        cible.querySelectorAll("[data-revele]").forEach(function (x) { x.classList.add("vu"); });
        cible.classList.add("vu");
        nav.querySelectorAll("a").forEach(function (x) { x.classList.toggle("actif", x === a); });
        cible.scrollIntoView({ behavior: ANIM ? "smooth" : "auto", block: "start" });
      });
    });
    nav.hidden = Object.keys(vus).length < 2;
    // Dans le menu : le nombre de nouveautés du dernier jour.
    var n = derniere && vus[derniere] ? vus[derniere].n : 0;
    var lien = document.querySelector('.liens a[href="#nouveautes"]');
    if (lien && n) lien.insertAdjacentHTML("beforeend", ' <span class="pastille" title="Nouveautés du dernier jour">' + n + "</span>");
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
      z.addEventListener("click", function () { ouvrirImage(p.images[0].src, p.images[0].alt || titre); });
      a.appendChild(z);
      a.appendChild(vue);
    } else {
      a.classList.add("sans-image", TEINTES[rangTeinte++ % TEINTES.length]);
      var mot = motCle(p.titre, p.texte);
      if (mot) a.appendChild(el("span", "mot titre", echapper(mot)));
    }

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

  /* ---------- Bibliothèque d'images ----------
     Toutes les captures : celles des nouveautés (CHANGELOG) et celles de captures/captures.json.
     Rangées par jour, la plus récente d'abord, avec des filtres par thème. */

  var THEMES = [
    { cle: "perso", nom: "Personnages", re: /personnage|cr[ée]ateur|apparence|cheveux|v[êe]tement|visage|parents|\bped|spawnped/i },
    { cle: "survie", nom: "Survie", re: /faim|soif|stress|manger|boire|nage|nager|mort|r[ée]anim|revive|a-terre/i },
    { cle: "metiers", nom: "Métiers & gangs", re: /m[ée]tier|gang|pizz|paie|salaire|droit/i },
    { cle: "objets", nom: "Inventaire", re: /inventaire|objet/i },
    { cle: "ecrans", nom: "HUD & écrans", re: /hud|notif|chargement|[ée]cran|nui|f8|touches|fen[êe]tre|chat|launcher/i },
    { cle: "outils", nom: "Outils", re: /admin|menu|resource|ox_?lib|zone|saisie|explor|spawn|voiture|position|lieu/i }
  ];
  var AUTRE = { cle: "monde", nom: "Le monde" };
  var PAR_PAGE = 12;

  function themeDe(texte) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].re.test(texte)) return THEMES[i];
    return AUTRE;
  }

  function cleDate(titre) {
    var d = (titre || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    return d ? +d[3] * 10000 + +d[2] * 100 + +d[1] : 0;
  }

  function texteDate(cle) {
    return cle ? (cle % 100) + " " + MOIS[Math.floor(cle / 100) % 100 - 1] : "En jeu";
  }

  var biblio = { toutes: [], filtre: "tout", montrees: PAR_PAGE, recente: 0 };

  function afficherGalerie(jours, extra) {
    var vues = {};
    var liste = [];
    function ajouter(x) {
      if (vues[x.src]) return;
      vues[x.src] = true;
      x.rang = liste.length;
      x.theme = themeDe([x.titre, x.sujet, x.src].join(" "));
      liste.push(x);
    }
    jours.forEach(function (j) {
      j.points.forEach(function (p) {
        p.images.forEach(function (img) {
          ajouter({ src: img.src, titre: img.alt || p.titre || court(p.texte), sujet: p.titre || court(p.texte), date: cleDate(j.titre), cadrage: "" });
        });
      });
    });
    ((extra && extra.captures) || []).forEach(function (c) {
      if (!/^captures\/[\w.-]+\.(jpe?g|png|webp)$/i.test(c.src)) return;
      ajouter({ src: c.src, titre: c.titre || "", sujet: c.legende || "", date: cleDate(c.date),
        cadrage: /^(left|right|center|top|bottom)( (left|right|center|top|bottom))?$/.test(c.cadrage || "") ? c.cadrage : "" });
    });
    // La plus récente d'abord ; à date égale, l'ordre du journal.
    liste.sort(function (a, b) { return b.date - a.date || a.rang - b.rang; });

    if (!liste.length) {
      document.getElementById("captures").hidden = true;
      var lien = document.querySelector('.liens a[href="#captures"]');
      if (lien) lien.hidden = true;
      return;
    }
    biblio.toutes = liste;
    biblio.recente = liste[0].date;
    document.getElementById("biblio-compte").textContent = pluriel(liste.length, "capture", "captures");
    afficherFiltresBiblio();
    afficherBiblio(false);
  }

  function afficherFiltresBiblio() {
    var box = document.getElementById("biblio-filtres");
    box.innerHTML = "";
    var n = {};
    biblio.toutes.forEach(function (x) { n[x.theme.cle] = (n[x.theme.cle] || 0) + 1; });
    var choix = [{ cle: "tout", nom: "Tout", n: biblio.toutes.length }];
    THEMES.concat([AUTRE]).forEach(function (t) { if (n[t.cle]) choix.push({ cle: t.cle, nom: t.nom, n: n[t.cle] }); });
    choix.forEach(function (c) {
      var b = el("button", "puce" + (c.cle === biblio.filtre ? " actif" : ""), echapper(c.nom) + " <span>" + c.n + "</span>");
      b.type = "button";
      b.setAttribute("aria-pressed", c.cle === biblio.filtre);
      b.addEventListener("click", function () {
        if (biblio.filtre === c.cle) return;
        biblio.filtre = c.cle;
        biblio.montrees = PAR_PAGE;
        box.querySelectorAll(".puce").forEach(function (x) {
          var on = x === b;
          x.classList.toggle("actif", on);
          x.setAttribute("aria-pressed", on);
        });
        afficherBiblio(true);
      });
      box.appendChild(b);
    });
  }

  function imagesFiltrees() {
    return biblio.filtre === "tout" ? biblio.toutes
      : biblio.toutes.filter(function (x) { return x.theme.cle === biblio.filtre; });
  }

  function afficherBiblio(animer) {
    var box = document.getElementById("galerie");
    var liste = imagesFiltrees();
    var montrees = liste.slice(0, biblio.montrees);
    box.innerHTML = "";
    var groupe = null, grille = null, rang = 0;
    montrees.forEach(function (x, i) {
      if (!groupe || groupe.date !== x.date) {
        var nb = liste.filter(function (y) { return y.date === x.date; }).length;
        groupe = el("section", "biblio-jour");
        groupe.date = x.date;
        groupe.appendChild(el("h3", "titre",
          echapper(texteDate(x.date)) + " <small>" + pluriel(nb, "capture", "captures") + "</small>" +
          (x.date && x.date === biblio.recente ? ' <span class="neuf">Nouveau</span>' : "")));
        grille = el("div", "biblio-grille");
        groupe.appendChild(grille);
        box.appendChild(groupe);
      }
      grille.appendChild(vignette(x, i, liste, animer ? rang++ : -1));
    });

    var plus = document.getElementById("biblio-plus");
    var reste = liste.length - montrees.length;
    plus.hidden = reste <= 0;
    if (reste > 0) plus.textContent = "Voir " + Math.min(reste, PAR_PAGE) + " captures de plus (" + reste + " restantes)";
  }

  document.getElementById("biblio-plus").addEventListener("click", function () {
    var avant = biblio.montrees;
    biblio.montrees += PAR_PAGE;
    afficherBiblio(false);
    // Seules les nouvelles vignettes arrivent en douceur.
    var toutes = document.querySelectorAll("#galerie .vignette");
    for (var i = avant; i < toutes.length; i++) {
      toutes[i].style.setProperty("--i", i - avant);
      toutes[i].classList.add("entre");
    }
  });

  function vignette(x, i, liste, rang) {
    var f = el("figure", "vignette");
    if (rang >= 0) { f.style.setProperty("--i", Math.min(rang, 11)); f.classList.add("entre"); }
    else f.dataset.revele = "";
    var b = el("button", "vignette-image");
    b.type = "button";
    b.setAttribute("aria-label", "Voir en grand : " + texteBrut(x.titre));
    var img = el("img");
    img.src = x.src;
    img.alt = "";
    img.loading = i < 4 ? "eager" : "lazy";
    img.decoding = "async";
    if (x.cadrage) img.style.objectPosition = x.cadrage;
    img.addEventListener("load", function () { f.classList.add("chargee"); });
    if (img.complete) f.classList.add("chargee");
    b.appendChild(img);
    b.appendChild(el("span", "theme", echapper(x.theme.nom)));
    b.addEventListener("click", function () { ouvrir(liste, i); });
    f.appendChild(b);
    f.appendChild(el("figcaption", "", enLigne(x.titre)));
    return f;
  }

  // Les images des cartes de nouveautés s'ouvrent dans la même visionneuse.
  function ouvrirImage(src, titre) {
    var i = biblio.toutes.findIndex(function (x) { return x.src === src; });
    if (i >= 0) ouvrir(biblio.toutes, i);
    else ouvrir([{ src: src, titre: titre, date: 0, theme: AUTRE }], 0);
  }

  /* ---------- Visionneuse ---------- */

  var dlg = document.getElementById("visionneuse");
  var vis = { liste: [], i: 0 };

  function ouvrir(liste, i) {
    vis.liste = liste;
    montrerImage(i, 0);
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); }
    else window.open(liste[i].src, "_blank");
  }

  function montrerImage(i, sens) {
    var n = vis.liste.length;
    vis.i = (i + n) % n;
    var x = vis.liste[vis.i];
    var img = document.getElementById("visionneuse-img");
    img.classList.remove("glisse-g", "glisse-d");
    void img.offsetWidth;
    if (sens) img.classList.add(sens > 0 ? "glisse-d" : "glisse-g");
    img.src = x.src;
    img.alt = texteBrut(x.titre);
    document.getElementById("visionneuse-texte").innerHTML = enLigne(x.titre);
    document.getElementById("visionneuse-info").textContent =
      [x.date ? texteDate(x.date) : "", x.theme ? x.theme.nom : "", n > 1 ? (vis.i + 1) + " / " + n : ""].filter(Boolean).join(" · ");
    dlg.classList.toggle("seule", n < 2);
    // On prépare l'image suivante pour qu'elle s'affiche tout de suite.
    if (n > 1) (new Image()).src = vis.liste[(vis.i + 1) % n].src;
  }

  document.getElementById("fermer").addEventListener("click", function () { dlg.close(); });
  document.getElementById("vis-prec").addEventListener("click", function () { montrerImage(vis.i - 1, -1); });
  document.getElementById("vis-suiv").addEventListener("click", function () { montrerImage(vis.i + 1, 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (vis.liste.length < 2) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); montrerImage(vis.i - 1, -1); }
    if (e.key === "ArrowRight") { e.preventDefault(); montrerImage(vis.i + 1, 1); }
  });
  // Au doigt : on glisse vers la gauche ou la droite.
  var depart = null;
  dlg.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") depart = { x: e.clientX, y: e.clientY }; });
  dlg.addEventListener("pointerup", function (e) {
    if (!depart || vis.liste.length < 2) { depart = null; return; }
    var dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    depart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) montrerImage(vis.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });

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

  /* ---------- TikTok ----------
   * La liste est dans site/tiktok.json, tenue à jour toute seule par .github/workflows/tiktok.yml.
   * On la lit d'abord sur GitHub (toujours la dernière version), sinon la copie du site.
   */
  var TIKTOK_SOURCES = [
    "https://raw.githubusercontent.com/Scrappyoff/reverse-roleplay-roadmap/main/site/tiktok.json",
    "tiktok.json"
  ];
  var TIKTOK_MAX = 2;

  function lireTiktok(i) {
    i = i || 0;
    if (i >= TIKTOK_SOURCES.length) return Promise.resolve(null);
    return lire(TIKTOK_SOURCES[i]).then(JSON.parse).catch(function () { return lireTiktok(i + 1); });
  }

  function afficherTiktok() {
    lireTiktok().then(function (d) {
      var videos = (d && d.videos || []).filter(function (v) { return /^\d{15,25}$/.test(v.id); }).slice(0, TIKTOK_MAX);
      if (!videos.length) return;
      var box = document.getElementById("videos");
      videos.forEach(function (v) {
        var f = el("figure", "video");
        var cadre = el("div", "video-cadre");
        var ifr = document.createElement("iframe");
        ifr.src = "https://www.tiktok.com/player/v1/" + v.id + "?description=1&music_info=1&rel=0";
        ifr.title = "Vidéo TikTok de @scrappy_dev";
        ifr.loading = "lazy";
        ifr.allow = "encrypted-media; fullscreen; picture-in-picture";
        ifr.setAttribute("allowfullscreen", "");
        cadre.appendChild(ifr);
        f.appendChild(cadre);
        var date = v.date ? new Date(v.date + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) : "";
        f.appendChild(el("figcaption", "", (date ? "<small>" + echapper(date) + "</small>" : "") +
          '<a href="https://www.tiktok.com/@scrappy_dev/video/' + v.id + '" target="_blank" rel="noopener">Voir sur TikTok</a>'));
        box.appendChild(f);
      });
      document.getElementById("tiktok").hidden = false;
      var lien = document.querySelector('.liens a[href="#tiktok"]');
      if (lien) lien.hidden = false;
    });
  }

  /* ---------- Démarrage ---------- */

  function lire(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(url + " : " + r.status);
      return r.text();
    });
  }

  afficherTiktok();
  Promise.all([lire(SOURCES.roadmap), lire(SOURCES.nouveautes).catch(function () { return ""; }),
    lire("captures/captures.json").then(JSON.parse).catch(function () { return null; })])
    .then(function (r) {
      var rm = lireRoadmap(r[0]);
      var jours = lireNouveautes(r[1]);
      afficherUne(rm, jours);
      afficherColonnes(rm);
      afficherEtapes(rm);
      brancherFiltres();
      afficherJournal(jours);
      afficherGalerie(jours, r[2]);
      afficherDons();
      animer();
    })
    .catch(function () {
      afficherDons();
      document.getElementById("etapes").innerHTML =
        '<li class="attente">Impossible de lire la feuille de route. Ouvre le site depuis GitHub Pages ou avec <code>site/apercu.ps1</code>.</li>';
      document.getElementById("journal").innerHTML = "";
      animer();
    });
})();
