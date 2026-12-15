# Reverse Roleplay : feuille de route

Un serveur RP propre sur GTA VI, dans l'esprit de FiveM : un monde vide au départ, et nos propres scripts, API et framework par-dessus.

Mis à jour à chaque avancée. Chaque mise à jour est annoncée sur le Discord.

**Avancement global : 18 %**

`███░░░░░░░░░░░░░░░░░` 18 %

Légende : ✅ fait et testé · 🔧 en cours · ⏳ à faire · ❌ essayé, ne marche pas

---

## 1. La fondation : un départ sans histoire (35 %)
`███████░░░░░░░░░░░░░`
- ✅ Compris comment le jeu choisit son mode de jeu.
- ❌ Démarrer sur un mode vide : le jeu le refuse (le mode histoire est le seul jouable dans cette version). On garde donc l'histoire, mais vidée de ses éléments.
- ✅ Plus de sauvegarde automatique de l'histoire en RP, ni de l'écran « Sauvegarde automatique impossible ».
- ⏳ L'histoire dans un état « terminé / vide » : plus de missions, rappels, appels, objectifs.
- ⏳ Plus d'écran de choix de profil : le jeu arrive direct.
- ⏳ Un personnage simple au départ, le serveur choisit le point d'apparition.

## 2. Nettoyer notre mod (10 %)
`██░░░░░░░░░░░░░░░░░░`
- 🔧 Bug des interactions qui s'annulent (il faut appuyer plusieurs fois).
- ⏳ Retirer les anciens bricolages devenus inutiles.
- ⏳ Le moins de travail possible à chaque image.

## 3. Le joueur (15 %)
`███░░░░░░░░░░░░░░░░░`
- ✅ Le RP a ses propres données, le Solo n'est jamais touché.
- ⏳ Créateur de personnage homme/femme à la première connexion.
- ⏳ Écran de chargement Reverse Roleplay, apparition et réapparition gérées par le serveur.

## 4. Le monde (20 %)
`████░░░░░░░░░░░░░░░░`
- ✅ Moins de PNJ et de voitures (réglable).
- ⏳ PNJ pas agressifs et pas armés.
- ⏳ Police réglable.
- ⏳ Carte dévoilée, intérieurs ouverts.
- ⏳ Véhicules libres, puis nos propres clés.
- ⏳ Les vrais noms des lieux.

## 5. Nos API, comme FiveM (5 %)
`█░░░░░░░░░░░░░░░░░░░`
- ⏳ Scripts Lua des ressources, côté jeu et côté serveur.
- ⏳ API : apparence, véhicules, armes, argent, objets, interactions. C'est le serveur qui décide.

## 6. Le multijoueur (35 %)
`███████░░░░░░░░░░░░░`
- ✅ Joueurs, véhicules et PNJ synchronisés entre les joueurs.
- ⏳ Notre « OneSync » : le serveur connaît tout le monde.
- ⏳ Chaque joueur ne reçoit que ce qui est près de lui.
- ⏳ Tests à plusieurs.

## 7. L'interface (10 %)
`██░░░░░░░░░░░░░░░░░░`
- ✅ Launcher Reverse Roleplay.
- ⏳ Notre menu Échap, notre carte, notre téléphone et notre HUD.
- ⏳ Notre propre menu admin.
- ⏳ Console F8 en jeu.

## 8. La documentation et le public (15 %)
`███░░░░░░░░░░░░░░░░░`
- ✅ Cette feuille de route publique et les annonces Discord.
- ⏳ Documentation comme docs.fivem.net : blips, armes, véhicules, peds, natives, nos API.

## 9. Notre framework RP (0 %)
`░░░░░░░░░░░░░░░░░░░░`
- ⏳ Comme QBCore ou ESX, mais écrit par nous : joueurs, personnages, argent, métiers, inventaire, base de données.

## 10. Les optimisations (35 %)
`███████░░░░░░░░░░░░░`
- ✅ Réglages graphiques trouvés et mis par défaut dans le launcher : image nette (DLSS Ultra qualité), moins de saccades.
- ✅ Chargement du monde plus rapide (4 fils de lecture au lieu de 2).
- ⏳ Moins de travail par image pour le mod et le serveur, mesures avant/après.

---

Les nouveautés, au jour le jour : [CHANGELOG.md](CHANGELOG.md)

*by Scrappy*
