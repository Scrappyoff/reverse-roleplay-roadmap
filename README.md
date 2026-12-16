# Reverse Roleplay : feuille de route

Une plateforme RP sur GTA VI, dans l'esprit de FiveM : un monde propre au départ, des ressources en Lua, un serveur à part avec son panneau admin, et notre propre framework RP par-dessus.

Refaite le 15/12/2026 après une étude complète de FiveM (idées seulement, code écrit par nous). On avance **dans l'ordre** : chaque étape s'appuie sur la précédente.

Mis à jour à chaque avancée, et chaque mise à jour est annoncée sur le Discord.

**Avancement global : 50 %**

`██████████░░░░░░░░░░` 50 %

Légende : ✅ fait et testé · 🔧 en cours · ⏳ à faire · ❌ essayé, ne marche pas

---

## 1. Un lancement propre (75 %)
`███████████████░░░░░`
- ✅ Le launcher règle le jeu tout seul : image nette, chargement rapide, plus de réglages qui reviennent.
- ✅ JOUER prépare les shaders puis lance le jeu, à chaque fois.
- ✅ Rien de l'histoire au départ : intro, missions, contacts, mais aussi boutiques, garages, activités et événements de rue refusés au lancement.
- ✅ L'argent de l'histoire retiré : 0 $ au départ, l'argent du RP est celui des ressources.
- 🔧 Reste : le téléphone, les objectifs et le menu pause du jeu.
- ✅ Plus de popup « Sauvegarde automatique impossible », plus aucune sauvegarde automatique en RP.
- ✅ Le chargement va jusqu'au monde sans rester bloqué, et les commandes marchent dès l'arrivée.
- ⏳ Plus d'écran multijoueur, de confidentialité ni de choix de profil.

## 2. La base Lua (85 %)
`█████████████████░░░`
- ✅ Les ressources comme FiveM (`fxmanifest.lua`, `ensure`, `restart`, dépendances), côté serveur et côté jeu.
- ✅ Événements dans les deux sens, exports, commandes, convars, erreurs claires ; une ressource cassée n'arrête pas les autres.
- 🔧 Les fonctions de GTA VI appelables depuis Lua, rangées par famille.

## 3. Le chargement comme FiveM (25 %)
`█████░░░░░░░░░░░░░░░`
- ✅ F8 montre tout ce qui se charge dès le lancement, comme FiveM (fichiers, shaders avec leur hash, mémoire, étapes de l'écran de chargement, scripts du jeu).
- 🔧 La connexion par étapes : infos, accueil (liste blanche, bans, file d'attente), téléchargement des ressources, apparition.
- ⏳ Notre écran de chargement par défaut, puis un écran personnalisé en ressource Lua.

## 4. La console F8 et le menu admin F4 (95 %)
`███████████████████░`
- ✅ Le menu admin sur F4, avec notre nom, réservé à l'équipe (droits envoyés par le serveur).
- ✅ La console F8 : journaux, erreurs, `connect`, `quit`, `resmon`, `bind`, convars `set` / `seta` / `setr`.
- ✅ La console F8 en Dear ImGui comme FiveM : menus à la souris, Resource Monitor, Réseau, Entités.
- ✅ Le chat comme FiveM, avec les suggestions de commandes et leurs paramètres.
- ✅ Le noclip comme dans notre base FiveM (touche N, souris + W/A/S/D).
- ✅ La commande F8 `entites` : tout ce qui est autour de toi (personnages, véhicules, objets) avec le modèle et la distance, et la liste complète dans un fichier.
- 🔧 Les derniers outils de FiveM : mini-console, cl_drawperf, profiler.

## 5. Le serveur à part, comme FXServer (75 %)
`███████████████░░░░░`
- ✅ `server.cfg` façon FiveM, `exec`, rôles et permissions, liste blanche, bans.
- ✅ Un superviseur qui relance le serveur après un plantage, et les joueurs qui se reconnectent tout seuls.
- ✅ Infos publiques du serveur sans jamais son adresse.
- ⏳ Le serveur en programme à part avec sa console ; se connecter par un nom ou un code de serveur.

## 6. Nettoyer notre mod (5 %)
`█░░░░░░░░░░░░░░░░░░░`
- 🔧 Bug des interactions qui s'annulent (il faut appuyer plusieurs fois) : à tester ensemble.
- ⏳ Retirer les anciens bricolages, le moins de travail possible à chaque image.

## 7. Les ressources de base, en Lua (60 %)
`████████████░░░░░░░░`
- 🔧 Apparition et réapparition, événements de mort et de véhicule, chat (`/me`, `/annonce`, mots interdits).
- ✅ La mort comme sur FiveM : à terre au lieu de la mort du jeu (plus d'écran rouge ni noir), E après 20 s pour se relever sur place, `/revive [ID]` pour l'équipe.
- ✅ Une ressource d'exemple commentée pour apprendre.
- ⏳ Les noms au-dessus des joueurs en ressource.

## 8. Le joueur (10 %)
`██░░░░░░░░░░░░░░░░░░`
- ✅ Le RP a ses propres données, le Solo n'est jamais touché.
- ⏳ Un personnage simple au départ, puis un créateur de personnage homme/femme.

## 9. Le monde (55 %)
`███████████░░░░░░░░░`
- ✅ Toute la carte inventoriée : 1,67 million d'objets placés, avec leur nom, leur position et leur catégorie (distributeurs de billets, pompes à essence, cabines, caisses, intérieurs…).
- ✅ Un monde vide comme sur FiveM : ni passants, ni circulation, ni voitures garées, ni trains, ni bateaux. Les ressources ajoutent ce qu'elles veulent (`setr rrp_population` pour remettre du monde).
- ✅ Plus de Jason ni de Lucia dans le monde : le mod les retire depuis les scripts du jeu.
- ✅ Plus rien du jeu de base : ni gardes dans les bâtiments, ni armes ou objets à ramasser, ni caméra cinématique quand on ne bouge plus.
- ⏳ PNJ pas agressifs, police réglable, carte dévoilée, intérieurs ouverts.
- ⏳ Véhicules libres, les vrais noms des lieux.

## 10. Le multijoueur, notre OneSync (40 %)
`████████░░░░░░░░░░░░`
- ✅ Joueurs, véhicules et PNJ synchronisés entre les joueurs.
- 🔧 Chacun reçoit moins souvent ce qui est loin ; valeurs partagées (state bags) ; mondes séparés (instances).
- ⏳ Le serveur connaît toutes les entités et leur propriétaire ; tests à plusieurs.

## 11. Sécurité et identité (70 %)
`██████████████░░░░░░`
- ✅ La licence : une identité par PC, impossible à voler, pour les bans et la liste blanche.
- ✅ Rôles, permissions et limite de requêtes par joueur.
- ✅ Les accès comme sur FiveM : `add_principal` et `add_ace` dans server.cfg.
- 🔧 Le serveur vérifie ce que les joueurs envoient (positions impossibles déjà refusées).
- ⏳ Le compte Discord comme identifiant.

## 12. Notre framework RP (35 %)
`███████░░░░░░░░░░░░░`
- ✅ La sauvegarde pour les scripts (KVP), gardée par licence.
- ✅ L'argent (liquide, banque) et les métiers.
- ✅ L'inventaire avec poids, donner, utiliser.
- ⏳ Les personnages, une vraie base de données si besoin.

## 13. Le panneau admin, comme txAdmin (30 %)
`██████░░░░░░░░░░░░░░`
- ✅ Dossiers des joueurs dans la console : avertissements, notes, pseudos, temps de jeu.
- ✅ Relance après un plantage, redémarrages programmés.
- ⏳ Panneau web, bot Discord, menu F4 relié au panneau.

## 14. L'interface (35 %)
`███████░░░░░░░░░░░░░`
- ✅ Launcher Reverse Roleplay, avec une fenêtre claire quand le jeu plante.
- 🔧 Coupés, à tester : la roue de personnages, le téléphone du jeu, et le menu pause de GTA sur Échap (collections, progression ; F10 pour quitter), à tester. Restent du HUD de GTA : le souffle sous l'eau, les aides et le nom du quartier.
- ⏳ Notre menu Échap, notre carte, notre téléphone et notre HUD.

## 15. La documentation (35 %)
`███████░░░░░░░░░░░░░`
- ✅ Cette feuille de route publique et les annonces Discord.
- ✅ Le manuel des scripts (ressources, événements, state bags, argent, inventaire).
- ⏳ Manuels du joueur et du serveur, une page par fonction de GTA VI, des exemples.

## 16. Les optimisations (tout du long) (55 %)
`███████████░░░░░░░░░`
- ✅ Réglages graphiques mesurés et mis par défaut dans le launcher.
- ✅ Préréglages « SHADDER » dans le launcher (Fluide, FPS max, Élevé, Ultra) : génération d'images 2x et réglages allégés en un clic.
- ✅ Chargement du monde plus rapide ; les joueurs lointains envoyés moins souvent.
- ✅ Plus de flash blanc pendant les freezes : notre Vodka répartit autrement les réserves de dessin (testé en jeu).
- ⏳ Moins de travail par image, mesures avant/après.

---

Les nouveautés, au jour le jour : [CHANGELOG.md](CHANGELOG.md)

*by Scrappy*
