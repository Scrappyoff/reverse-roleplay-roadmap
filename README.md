# Reverse Roleplay : feuille de route

Une plateforme RP sur GTA VI, dans l'esprit de FiveM : un monde propre au départ, des ressources en Lua, un serveur à part avec son panneau admin, et notre propre framework RP par-dessus.

Refaite le 15/12/2026 après une étude complète de FiveM (idées seulement, code écrit par nous). On avance **dans l'ordre** : chaque étape s'appuie sur la précédente.

Mis à jour à chaque avancée, et chaque mise à jour est annoncée sur le Discord.

**Avancement global : 17 %**

`███░░░░░░░░░░░░░░░░░` 17 %

Légende : ✅ fait et testé · 🔧 en cours · ⏳ à faire · ❌ essayé, ne marche pas

---

## 1. Un lancement propre (30 %)
`██████░░░░░░░░░░░░░░`
- ✅ Le launcher règle le jeu tout seul : image nette, chargement rapide, plus de réglages qui reviennent.
- 🔧 JOUER prépare puis lance le jeu, à chaque fois.
- ⏳ Plus d'écran multijoueur, de confidentialité ni de choix de profil.
- ⏳ Rien de l'histoire visible au départ (intro, téléphone, objectifs).
- ✅ Plus de popup « Sauvegarde automatique impossible ».

## 2. La base Lua (20 %)
`████░░░░░░░░░░░░░░░░`
- ✅ Les ressources comme FiveM côté serveur (`fxmanifest.lua`, `ensure`, dépendances).
- ⏳ Les scripts Lua qui tournent dans le jeu et sur le serveur.
- ⏳ Événements, exports, commandes et convars en Lua.
- ⏳ Les fonctions de GTA VI appelables depuis Lua, rangées par famille.

## 3. Le chargement comme FiveM (5 %)
`█░░░░░░░░░░░░░░░░░░░`
- ⏳ La connexion par étapes : infos, accueil, téléchargement des ressources, démarrage, monde, apparition.
- ⏳ Notre écran de chargement par défaut : la liste des étapes qui défile et le rond en bas à droite.
- ⏳ Un écran de chargement personnalisé en ressource Lua.

## 4. La console F8 et le menu admin F4 (10 %)
`██░░░░░░░░░░░░░░░░░░`
- 🔧 Le menu admin passe sur F4, avec notre nom.
- ⏳ La console F8 : journaux, erreurs, commandes (`connect`, `quit`, `resmon`…), convars.

## 5. Le serveur à part, comme FXServer (40 %)
`████████░░░░░░░░░░░░`
- ✅ `server.cfg` façon FiveM, rôles et permissions, liste blanche, bans.
- ✅ Le launcher affiche les joueurs connectés sur les places.
- ⏳ Le serveur devient un programme à part, avec sa console.
- ⏳ Se connecter sans jamais montrer l'adresse du serveur.

## 6. Nettoyer notre mod (5 %)
`█░░░░░░░░░░░░░░░░░░░`
- 🔧 Bug des interactions qui s'annulent (il faut appuyer plusieurs fois).
- ⏳ Retirer les anciens bricolages, le moins de travail possible à chaque image.

## 7. Les ressources de base, en Lua (5 %)
`█░░░░░░░░░░░░░░░░░░░`
- ⏳ Apparition et réapparition, événements de mort et de véhicule, chat, noms au-dessus des joueurs.

## 8. Le joueur (10 %)
`██░░░░░░░░░░░░░░░░░░`
- ✅ Le RP a ses propres données, le Solo n'est jamais touché.
- ⏳ Un personnage simple au départ, puis un créateur de personnage homme/femme.

## 9. Le monde (20 %)
`████░░░░░░░░░░░░░░░░`
- ✅ Moins de PNJ et de voitures (réglable).
- ⏳ PNJ pas agressifs, police réglable, carte dévoilée, intérieurs ouverts.
- ⏳ Véhicules libres, les vrais noms des lieux.

## 10. Le multijoueur, notre OneSync (30 %)
`██████░░░░░░░░░░░░░░`
- ✅ Joueurs, véhicules et PNJ synchronisés entre les joueurs.
- ⏳ Le serveur connaît toutes les entités ; chacun ne reçoit que ce qui est près de lui.
- ⏳ Valeurs partagées (state bags), mondes séparés (instances), tests à plusieurs.

## 11. Sécurité et identité (30 %)
`██████░░░░░░░░░░░░░░`
- ✅ Rôles, permissions et limite de requêtes par joueur.
- ⏳ Identifiants (Discord), permissions façon FiveM, le serveur vérifie tout.

## 12. Notre framework RP (0 %)
`░░░░░░░░░░░░░░░░░░░░`
- ⏳ Comme QBCore ou ESX, mais écrit par nous en Lua : personnages, argent, métiers, inventaire, base de données.

## 13. Le panneau admin, comme txAdmin (5 %)
`█░░░░░░░░░░░░░░░░░░░`
- ⏳ Panneau web : console, ressources, joueurs, bans, avertissements, redémarrages programmés, bot Discord.
- ⏳ Le menu admin en jeu relié au panneau.

## 14. L'interface (10 %)
`██░░░░░░░░░░░░░░░░░░`
- ✅ Launcher Reverse Roleplay.
- ⏳ Notre menu Échap, notre carte, notre téléphone et notre HUD.

## 15. La documentation (10 %)
`██░░░░░░░░░░░░░░░░░░`
- ✅ Cette feuille de route publique et les annonces Discord.
- ⏳ Manuels du joueur, du serveur et des scripts, une page par fonction de GTA VI, des exemples.

## 16. Les optimisations (tout du long) (40 %)
`████████░░░░░░░░░░░░`
- ✅ Réglages graphiques mesurés et mis par défaut dans le launcher.
- ✅ Chargement du monde plus rapide.
- ⏳ Moins de travail par image, mesures avant/après.

---

Les nouveautés, au jour le jour : [CHANGELOG.md](CHANGELOG.md)

*by Scrappy*
