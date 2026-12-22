# Reverse Roleplay : feuille de route

Une plateforme RP sur GTA VI, dans l'esprit de FiveM : un monde propre au départ, des ressources en Lua, un serveur à part avec son panneau admin, et notre propre framework RP par-dessus.

Refaite en entier le 16/12/2026 au soir, après une étude complète de FiveM : citizenfx, OneSync, Qbox, QBCore, ox_lib, ox_inventory, ox_target. On n'en a pris que les idées, et tout le code est écrit par nous. Chaque étape est découpée en petites tâches, cochées une à une. Le % d'une étape, c'est le nombre de tâches faites **et testées en jeu**, divisé par le nombre total de tâches. L'ancienne version annonçait 50 % parce qu'elle oubliait des pans entiers ; celle-ci compte tout.

On avance **dans l'ordre** : chaque étape s'appuie sur la précédente. La page est mise à jour à chaque avancée, et chaque mise à jour est annoncée sur le Discord.

**Avancement global : 45 %**

`█████████░░░░░░░░░░░` 45 %

Légende : ✅ fait et testé · 🔧 en cours · ⏳ à faire

---

## 1. Un lancement propre, un monde vierge (67 %)
<!-- poids 4 -->
- ✅ Le launcher règle le jeu tout seul (image nette, chargement rapide).
- ✅ JOUER prépare les shaders puis lance le jeu.
- ✅ Le moteur du jeu est Tequila (solo testé en jeu), livré avec le launcher : plus de téléchargement de Vodka, le launcher n'affiche plus que la version livrée.
- ✅ Le launcher en 4 pages : Jouer, Réglages, Mon PC, Journaux. Mon PC réunit les mises à jour, les composants et la config du PC ; la page Jouer montre si tout est prêt, trois profils en un clic et la dernière partie (durée, saccades). Vérifié à l'écran.
- 🔧 Mon PC repère les composants qui manquent (Visual C++ de Microsoft, planification GPU…) et les installe en un clic ; la détection est testée, l'installation de Visual C++ pas encore.
- ✅ Le launcher s'appelle juste « Reverse » (le mode « Serveur RP » garde son nom).
- 🔧 Dans la page Mon PC du launcher, un bouton « Télécharger » sur chaque composant (Direct3D 12, DLSS, FSR, Streamline…) et « Tout télécharger » pour ce qui manque ; les boutons s'affichent, le téléchargement d'un composant absent reste à essayer. Reste aussi la mise à jour du launcher.
- ✅ « Tout revérifier » ne fige plus le launcher : les vérifications de Windows tournent en arrière-plan.
- 🔧 La mémoire virtuelle de Windows se règle toute seule (16–32 Go, accord administrateur, redémarrage) quand elle est trop petite ; pas encore appliquée pour de vrai.
- ✅ Mode pur du serveur RP : un anti-triche maison vérifie les fichiers du jeu et l'état du PC (Secure Boot…) à l'entrée, rapport signé ; essayé en vraie partie : un fichier inconnu est refusé et le jeu se ferme.
- ✅ Serveur hors ligne : le launcher le dit avant de lancer le jeu.
- ✅ Les scripts de l'histoire sont refusés au lancement (missions, contacts, boutiques, activités, événements de rue).
- ✅ L'argent de l'histoire est retiré : 0 $ au départ.
- ✅ Plus de sauvegarde automatique en RP.
- ✅ Un monde vide : plus de passants, de circulation ni de voitures garées.
- ✅ Jason et Lucia ne traînent plus dans le monde.
- ✅ Plus d'intro « Vice City » à l'arrivée : on passe directement du chargement au monde.
- ✅ La fenêtre du jeu à notre nom : « Reverse GTA VI » et notre logo (barre des tâches, Alt-Tab).
- ✅ L'activité Discord « Joue à Reverse GTA VI » (logo, temps de jeu, nombre de joueurs, bouton « Voir la progression »).
- ✅ Plus de ralenti quand on ouvre la roue des armes ou de la radio.
- 🔧 Les aides du jeu (« F » pour ouvrir, entrer…) et les roues sont de nouveau affichées, sans la minicarte ni l'argent de l'histoire.
- 🔧 Le téléphone, les rappels et les objectifs de l'histoire coupés.
- 🔧 Plus de notifications de progression de l'histoire (compétences, objets ramassés, missions, activités). Option coupée dans le jeu, à vérifier sur une vraie notification.
- ✅ Les astuces du jeu coupées (vérifié en nageant).
- 🔧 Le nom du lieu en bas à gauche (« Maison de Jason ») coupé ; à confirmer en jouant.
- 🔧 Les messages de restrictions des planques de l'histoire (maison de Jason, motel…) coupés avec le panneau d'aide ; à confirmer en jouant.
- ✅ Les outils d'essai retirés : plus de panneau de test, de touche de test ni de réglages d'essai dans le mod et le serveur. Ce qui tourne chez les joueurs, c'est seulement le vrai jeu.
- ✅ Le profil choisi tout seul (plus besoin d'appuyer sur Maj).
- ⏳ Plus d'écrans multijoueur ni de confidentialité au lancement.
- ⏳ Les PNJ qui restent (« gros bug PNJ ») trouvés et retirés proprement.

## 2. La base Lua, comme FiveM (74 %)
<!-- poids 6 -->
- ✅ `fxmanifest.lua`, `ensure`, `restart`, `refresh`, dépendances.
- ✅ Scripts serveur, client et partagés ; les fichiers client sont envoyés avec un cache.
- ✅ Événements locaux et réseau, `source`, filtre `RegisterNetEvent`.
- ✅ Exports entre ressources.
- ✅ `RegisterCommand` avec droits.
- ✅ Convars (`GetConvar`, `setr`).
- ✅ Stockage KVP côté serveur.
- ✅ `CreateThread`, `Wait`, `SetTimeout`, `vector3`.
- ✅ Une ressource cassée n'arrête pas les autres, avec des erreurs claires.
- ✅ `json.encode` / `json.decode`, `promise` et `Citizen.Await`, `vector4`, `table.clone`, `table.wipe` (utilisés par qb-core et ox_lib, en jeu).
- ✅ Fichiers d'une autre ressource dans le manifeste (`@ox_lib/init.lua`…), manifestes FiveM (`cerulean`) acceptés.
- ✅ Fonctions et objets passés d'une ressource à l'autre par les exports (rappels, objets avec méthodes, comme `GetCoreObject`).
- ✅ Gros événements réseau (plus de 800 octets) envoyés en morceaux et recollés : jusqu'à 1 Mo vers le joueur, 64 Ko vers le serveur.
- 🔧 `LoadResourceFile`, `GetResourceState`, `GetInvokingResource`, `GetResourceMetadata`, `ExecuteCommand`.
- 🔧 La syntaxe Lua propre à FiveM acceptée (`a?.b`, `x += 1`, `` `hash` ``, `!=`), sans changer les numéros de ligne des erreurs.
- ✅ `RegisterKeyMapping` : une touche lance la commande d'un script (`+commande` à l'appui, `-commande` au relâchement), avec les noms de touches de FiveM (`F7`, `LMENU`, `TAB`…).
- 🔧 KVP côté client (gardé pendant la partie, reste à l'écrire sur le disque).
- ⏳ Rechargement à chaud d'une ressource côté jeu, sans relancer.
- ⏳ Les clés `ui_page`, `files`, `loadscreen` du manifeste.

## 3. Les fonctions de GTA VI pour les scripts (41 %)
<!-- poids 5 -->
- ✅ Les fonctions du jeu appelées depuis l'intérieur de ses scripts (comme ViceHook).
- ✅ Nos fonctions maison : `RevivePlayer`, `IsPlayerDowned`.
- 🔧 Une centaine de fonctions typées et testées (joueur, véhicule, heure, météo, contrôles).
- ✅ Filet de sécurité : une fonction de GTA V absente est ignorée et notée une fois, au lieu de faire tomber tout le script.
- ✅ Fonctions FiveM du joueur : `PlayerId`, `GetPlayerServerId`, `GetPlayerPed` (aussi sur le serveur, avec sa position et son cap).
- ⏳ Les familles de base complètes : entités, personnages, véhicules, caméra, chargement des modèles.
- ✅ `GetCurrentPedWeapon` / `GetSelectedPedWeapon` : l'arme en main, avec la vraie fonction de GTA VI.
- ⏳ Créer et supprimer des personnages, véhicules et objets depuis Lua.
- ⏳ Animations et tâches (`TaskPlayAnim`, entrer dans un véhicule…).
- ✅ Blips sur la carte : `AddBlipForCoord`, le nom, les couleurs (`SetBlipColour`), le style, `RemoveBlip`.
- 🔧 Carte vidée des points du mode histoire : Street Food parti ; les arrêts de bus sont revenus dans « Véhicules ».
- ✅ Légende de la carte : « Explorer la Leonida » retiré de la liste et de sa bulle, ton pseudo à la place de « Lucia » dans « Personnel ». Les textes du jeu sont remplacés à la source.
- 🔧 Légende de la carte : les noms des onglets INFOS / PROGRESSION sont cachés, mais on y accède encore avec Tab / Q (à désactiver pour de bon). Reste aussi la catégorie « Histoire » (ligne vide) et le « $0 » de l'argent de l'histoire (un nombre mis en forme, pas un texte).
- ⏳ Catégories de la légende pour nos blips, toutes les icônes nommées, marqueurs et texte à l'écran.
- ⏳ Fonctions qui renvoient plusieurs valeurs (pointeurs) et textes.
- ⏳ Une page de doc par fonction, générée automatiquement.
- ⏳ Un traceur de fonctions dans F8.

## 4. Le serveur, comme FXServer (50 %)
<!-- poids 5 -->
- ✅ `server.cfg` : `exec`, `set`, `setr`, `sets`, `ensure`.
- ✅ Infos du serveur et liste des joueurs, sans jamais montrer l'adresse.
- ✅ Serveur de fichiers pour les ressources.
- ✅ Superviseur qui relance le serveur après un plantage.
- ✅ Reconnexion automatique des joueurs.
- ⏳ Le serveur dans sa propre fenêtre de console, plus pratique.
- ⏳ Rejoindre par un nom ou un code, sans adresse.
- ⏳ Places max qui comptent aussi les joueurs en train de se connecter.
- ⏳ File d'attente avec priorités.
- ⏳ Journal des connexions (adresse masquée).

## 5. Sécurité et identité (20 %)
<!-- poids 5 -->
- ✅ Une licence par PC.
- ✅ Les droits comme FiveM (`add_ace`, `add_principal`, `command.<nom>`).
- ✅ Limites d'événements par joueur.
- 🔧 Les positions impossibles refusées.
- ⏳ Les abus d'événements jetés, puis le joueur expulsé s'il insiste.
- ⏳ Commandes `test_ace` et `list_aces` pour vérifier les droits.
- ⏳ Identifiant Discord.
- ⏳ Liste blanche des événements qu'un joueur peut envoyer.
- ⏳ Vérifications côté serveur (distances, montants).
- ⏳ Vérification que le jeu du joueur n'est pas modifié.
- ⏳ **Pure mode comme FiveM** (`sv_pureLevel`, réglé par le serveur) : en ligne, seuls notre mod et les ressources envoyées par le serveur sont chargés. Les fichiers du jeu, les mods, les chargeurs (ASI, DLL à côté du jeu) et les ressources du joueur sont vérifiés (empreinte signée), sinon pas de connexion. Contre les moddeurs et les tricheurs.
- ⏳ Le serveur décide de tout ce qui touche le jeu des autres (densité de la foule et du trafic…) : le launcher ou le PC du joueur ne peut pas le changer.
- 🔧 Les codes de triche du jeu coupés en ligne (`set rrp_cheats false`, par défaut). Fait et chargé en jeu ; reste à essayer un vrai code pour le prouver.
- ⏳ Les touches de l'émulateur coupées en ligne (seuls le serveur et ses ressources décident des touches).
- 🔧 Les réglages de développement du mod ignorés en ligne : seul le launcher peut en poser, sauf si le serveur autorise les tests (`setr rrp_tests true`). Fait ; reste à essayer un faux réglage pour le prouver.

## 6. La connexion et le chargement, comme FiveM (79 %)
<!-- poids 4 -->
- ✅ Chaque étape du chargement affichée dans F8.
- ✅ Les messages du serveur pendant la connexion (attente, refus).
- ⏳ Ces messages affichés à l'écran.
- ✅ Notre écran de chargement couvre celui de GTA, du démarrage du jeu jusqu'au monde.
- ✅ L'écran de chargement en ressource (`rrp-loadscreen`, une page web comme sur FiveM, modifiable par l'admin).
- ✅ Le loading screen de la base Reverse (bLoadingScreen) repris dans cette ressource.
- ⏳ L'écran fermé par la ressource quand le joueur est prêt.
- ✅ Le joueur caché par l'écran jusqu'à son point d'apparition, puis un fondu.
- ✅ Une barre de progression qui suit les vraies étapes du lancement (démarrage, connexion, ville, personnage, arrivée), avec les mêmes messages que FiveM et des durées apprises d'un lancement à l'autre.
- ✅ On peut cliquer sur l'écran de chargement (touches, musique), et le jeu derrière ne reçoit rien pendant ce temps.
- ✅ La vraie préparation graphique sur l'écran de chargement : le nombre de pipelines faits et restants, lu directement dans le moteur (aussi dans le Vodka officiel 0.8.1, retrouvé par son code), avec le temps restant ; les ressources du serveur une par une.
- ✅ Un écran de chargement minimaliste : un petit bloc en bas (étape, barre fine, pourcentage, 5 points) et les images du serveur en plein écran, en pleine qualité.
- ✅ L'écran « Sélecteur de profil » passé tout seul même sous l'écran de chargement (Maj et X de la manette), sans toucher au clavier, et même quand une autre fenêtre est devant le jeu : vérifié sur le Vodka officiel 0.8.1.
- ⏳ Suivre chaque fichier chargé par le jeu (le « Loading game xx % » de FiveM).

## 7. La console F8 et les outils de dev (65 %)
<!-- poids 3 -->
- ✅ Console F8 comme FiveM (ImGui, couleurs, historique, Tab).
- ✅ F8 lisible : les statistiques du moteur répétées toutes les 5 s (images, GPU, mémoire) n'y défilent plus, seuls les messages utiles restent ; la molette et Page précédente remontent l'historique.
- ✅ `connect`, `quit`, `disconnect`, `bind`, `cl_drawfps`, `set`.
- ✅ Resource Monitor, fenêtre Réseau.
- ✅ Noclip (N).
- ✅ `entites` : tout ce qui est autour avec son vrai nom.
- 🔧 `tpm` : aller au point posé sur la carte (même fonction que le menu F4, reste à tester en commande).
- ✅ `tp x y [z]` (au sol si pas de z) et `back`, dans F8 ou le chat, avec les droits du serveur.
- ⏳ `/tp ID`, `/bring ID`.
- ✅ `coords` : la position et le cap affichés en continu.
- ✅ `copycoords [v4|v3|json|lua|cfg]` : la position copiée, prête à coller dans un script ou dans server.cfg.
- ⏳ `/car`, `/dv`, `/fix`, `/heal`, `/god`.
- ⏳ Infos du véhicule à l'écran (vitesse, rapport, régime, état).
- ⏳ L'inspecteur : tout sur ce qu'on vise (modèle, état, propriétaire).
- ⏳ Créateur de zones et outil pour placer des objets.
- ✅ Faire apparaître par le **nom** : `spawnveh buffalo6`, `spawnped`, `pedmodel`, `spawnprop prop_am_bbq_02a` (véhicules, personnages, animaux et objets nommés comme dans les fichiers du jeu).
- ✅ Explorateur d'objets : `propfind chair` puis `propnext` / `propprev`, l'objet posé au sol devant soi avec son nom (13 466 accessoires), `delprop` pour tout retirer.
- ✅ Explorateur d'animations : `animfind kneel inspect` puis `animnext` / `animprev`, joué en boucle sur le personnage, `stopanim` ; les « scénarios » du jeu avec `scenario` (bras croisés, canette en main, mains jointes…).
- 🔧 Navigateurs de personnages, véhicules et objets (« RRP Explorer ») : listes complètes `classify`, `dumpvehicles`, `dumpitems`. Reste : tourner l'objet montré, une vraie fenêtre de recherche.
- ✅ **Éditeur en direct** (local, développement seulement) : on change les textes et les règles du jeu pendant qu'il tourne, sans redémarrer. Un fichier de règles rechargé toutes les secondes (cacher ou remplacer un texte) et des commandes pour chercher, lire et écrire des octets en mémoire ou relever ce que l'écran demande. Testé en jeu : les noms des onglets INFOS / PROGRESSION ont disparu en direct.

## 8. Les pages web en jeu (NUI) (63 %)
<!-- poids 8 -->
- ✅ Le moteur web, au-dessus de l'image du jeu (WebView2, le Chromium de Windows).
- ✅ `ui_page` d'une ressource.
- ✅ `SendNUIMessage`, du Lua vers la page.
- ✅ `RegisterNUICallback`, de la page vers le Lua.
- ✅ `SetNuiFocus` : clavier et souris pour la page.
- ⏳ Plusieurs pages affichées en même temps.
- ⏳ Une page affichée sur un écran dans le monde.
- ⏳ Outils de développeur pour les pages.

## 9. Notre OneSync (22 %)
<!-- poids 12 -->
- ✅ Les joueurs synchronisés (position, animations, véhicules).
- ✅ Véhicules et PNJ relayés d'un joueur à l'autre.
- ✅ Les joueurs lointains envoyés moins souvent.
- ✅ State bags (`GlobalState`, `Player(id).state`).
- ✅ Routing buckets pour les joueurs (instances).
- ⏳ `Entity(netId).state`.
- ⏳ Une horloge commune : chaque position porte son heure d'envoi.
- ⏳ Un petit retard d'affichage qui s'adapte à la connexion de chacun (moins de saccades).
- ⏳ Des courbes fluides entre deux positions, et les téléportations reconnues.
- ⏳ Le serveur relaie toutes les positions reçues, pas seulement la dernière.
- ⏳ Le dernier état de chaque joueur (apparence, arme, véhicule) donné tout de suite à celui qui arrive.
- ⏳ Messages importants regroupés, et renvoyés selon le ping.
- ⏳ Fréquence d'envoi par paliers de distance, avec une zone d'entrée et de sortie.
- ⏳ Le serveur connaît chaque entité (numéro réseau, modèle, position, instance).
- ⏳ Un seul propriétaire par entité, qui passe au joueur le plus proche (un ancien conducteur ne peut plus la bouger).
- ⏳ Ce qui arrive à une entité quand son propriétaire part.
- ⏳ Véhicules créés par le serveur, qui restent.
- ⏳ Fonctions serveur qui lisent l'état des entités.
- ⏳ Contrôle de qui peut créer des entités.
- ⏳ Instances complètes, avec leurs entités.
- ⏳ Événements de création et de suppression d'entités, dégâts annulables.
- ⏳ Tests avec plusieurs vrais joueurs, puis des bots à 32 et 64, et un faux mauvais réseau pour mesurer la synchro.
- ⏳ 128 joueurs et plus, avec la bande passante mesurée.

## 10. La base de données (75 %)
<!-- poids 4 -->
- ✅ Stockage simple (KVP) en attendant.
- ✅ MariaDB en local (XAMPP), fermée au réseau : seul ce PC peut s'y connecter.
- ✅ La base démarre toute seule avec le serveur (et s'arrête avec lui).
- ✅ Requêtes depuis Lua, comme oxmysql (`query`, `single`, `scalar`, `insert`, `update`, anciens noms `MySQL.Async` / `Sync`), avec un connecteur intégré au serveur.
- ✅ Paramètres échappés (`?`, `@nom`, `:nom`) et transactions (une erreur annule tout).
- 🔧 Rappels passés par `exports.oxmysql:…` depuis une autre ressource (marchent sur la vraie base, reste le test en jeu).
- ⏳ Tables créées par chaque ressource.
- ✅ Journal des requêtes lentes (plus de 150 ms, réglable).

## 11. La bibliothèque des scripts, comme ox_lib (54 %)
<!-- poids 6 -->
- ✅ Callbacks entre jeu et serveur (`lib.callback`).
- ✅ Notifications (affichées par nos notifications Reverse).
- ✅ Barres de progression, en français.
- ✅ Menus : le contextuel (à la souris) et celui au clavier (flèches, Entrée, choix gauche / droite).
- ✅ Fenêtres de saisie et d'alerte.
- ✅ Texte d'aide à l'écran.
- ✅ Zones (boîte, sphère, polygone) et points : entrer, sortir, être tout près (essayé en jeu avec une sphère et un point ; boîtes et polygones vérifiés par les tests).
- 🔧 Langues : ox_lib en français (`setr ox:locale "fr"`), le reste à vérifier.
- 🔧 Commandes avec aide et paramètres (`lib.addCommand`, testé) ; touches réglables pas encore.
- 🔧 Trouver le joueur, le véhicule ou l'objet le plus proche : les personnages oui, les autres joueurs pas encore visibles des scripts.
- ⏳ Chargement des modèles et animations.
- ⏳ Rayon depuis la caméra.
- ⏳ Propriétés des véhicules (lire et appliquer).

## 12. Le cœur du framework RP (100 %)
<!-- poids 8 -->
- ✅ Argent liquide et banque par joueur.
- ✅ Un métier simple.
- ✅ qb-core et ox_lib de notre ancienne base FiveM tournent sur notre serveur **et en jeu**, sans erreur.
- ✅ Un joueur est connecté à qb-core en arrivant : son personnage est créé, puis retrouvé, dans la base (connexion automatique en attendant le créateur de personnage).
- ✅ Plusieurs personnages par joueur (jusqu'à 4, réglable dans server.cfg).
- ✅ L'objet joueur avec ses fonctions (sauvegarde testée).
- ✅ Grades et prise de service.
- ✅ Gangs.
- ✅ Faim et soif : elles baissent avec le temps, on mange et on boit avec les objets de l'inventaire.
- ✅ Stress.
- ✅ Listes partagées : objets (ceux de notre inventaire), métiers, gangs, véhicules.
- ✅ Paie.
- ✅ Sauvegarde régulière (toutes les 5 minutes) et au départ du joueur : il revient là où il était.
- ✅ Événements « joueur chargé » et « joueur parti ».
- ✅ Droits selon le métier et le gang : une commande réservée à un métier, un grade, au service ou à un gang.

## 13. Le personnage et l'apparition (100 %)
<!-- poids 6 -->
- ✅ Points de réapparition choisis par le serveur.
- ✅ La mort comme sur FiveM : à terre, E pour se relever, `/revive`.
- ✅ Plus de sang ni de blessures sur le corps quand on se relève.
- ✅ Des corps de base, femme et homme (jeune, jeune 2, âgé), sans personnage de l'histoire.
- ✅ Choix du personnage, à part des autres joueurs : jusqu'à 4 personnages par joueur, aperçu en direct, jouer, créer, supprimer (avec confirmation). Chaque personnage repart là où il s'était arrêté.
- ✅ Création de l'identité (prénom, nom, nationalité, date de naissance tapée au clavier, sexe).
- ✅ Créateur de personnage en 5 étapes : corps, parents (mère, père, peau, yeux), détails du visage, cheveux et barbe avec leurs couleurs, tenue complète puis vêtements pièce par pièce, plus « Tout au hasard ».
- ✅ Changer un seul vêtement (juste le t-shirt, le pantalon, les chaussures…) sans perdre le corps : la tenue est refaite en entier à chaque choix.
- ✅ Tenues enregistrées et remises à la connexion.
- ✅ `/apparence` : « Annuler » ferme sans rien garder et remet l'apparence d'avant.
- ✅ Choix du lieu d'apparition après JOUER : dernière position ou un lieu du serveur (le porche, la plage, le centre-ville ; liste réglable dans server.cfg).

## 14. Les ressources de base (38 %)
<!-- poids 4 -->
- ✅ Le chat (T, `/me`, `/annonce`, mots interdits).
- ✅ Les événements de mort et de véhicule.
- ✅ Une ressource d'exemple commentée.
- 🔧 Suggestions de commandes dans le chat.
- ⏳ Le chat en page web, avec les accents.
- ⏳ Les noms au-dessus des joueurs en ressource.
- ⏳ Météo et heure synchronisées par une ressource.
- ⏳ Liste des joueurs.

## 15. Le monde (14 %)
<!-- poids 4 -->
- ✅ Toute la carte inventoriée (1,67 million d'objets placés).
- ⏳ La carte sans les icônes de l'histoire.
- ⏳ Intérieurs ouverts.
- ⏳ Véhicules libres, sans clé de l'histoire.
- ⏳ Vrais noms des lieux.
- ⏳ Braquages et « Fouiller » du jeu coupés à la source.
- ⏳ Portes verrouillables par script.

## 16. L'inventaire et les interactions (13 %)
<!-- poids 5 -->
- ✅ Inventaire côté serveur (poids, donner, utiliser).
- ⏳ L'inventaire en page web.
- ⏳ Infos sur chaque objet (numéro de série, usure…).
- ⏳ Coffres, coffre de voiture, objets au sol.
- ⏳ Magasins.
- ⏳ Armes comme objets.
- ⏳ Le ciblage avec Alt, comme ox_target.
- ⏳ Menu radial.

## 17. L'interface (43 %)
<!-- poids 4 -->
- ✅ Launcher Reverse Roleplay.
- 🔧 Le HUD de GTA caché (minicarte, heure, barres de vie) : il ne revient plus avec la flèche Bas (testé à pied). Reste à voir en voiture et pour les aides « F » du jeu.
- ✅ Le HUD Reverse : vie, armure, faim, soif, argent liquide et banque, métier (la voix s'y ajoutera avec la voix).
- ✅ HUD du véhicule : vitesse en km/h et moteur.
- ⏳ Notre menu Échap.
- ⏳ Notre carte.
- ⏳ Réglages du joueur enregistrés.

## 18. La voix (0 %)
<!-- poids 5 -->
- ⏳ Serveur de voix.
- ⏳ Micro et son compressé.
- ⏳ Voix de proximité en 3D, trois portées.
- ⏳ Radio.
- ⏳ Appels téléphoniques.
- ⏳ Qui parle à l'écran, appuyer pour parler, réduction du bruit.

## 19. L'économie et les services (0 %)
<!-- poids 7 -->
- ⏳ Comptes en banque perso et société.
- ⏳ Distributeurs de billets (289 repérés sur la carte).
- ⏳ Factures.
- ⏳ Garages et fourrière.
- ⏳ Concession.
- ⏳ Clés de véhicule.
- ⏳ Essence (386 pompes repérées).
- ⏳ Logements.
- ⏳ Mairie, carte d'identité, permis.
- ⏳ Menu patron.
- ⏳ EMS : prise de service, alertes, soins, hôpital.
- ⏳ Métiers de départ (taxi, dépanneuse, livreur).

## 20. Le téléphone (0 %)
<!-- poids 4 -->
- ⏳ Le téléphone en page web.
- ⏳ Contacts et SMS.
- ⏳ Appels.
- ⏳ Banque.
- ⏳ Annonces et réseau social.
- ⏳ Photos.

## 21. Le panneau admin, comme txAdmin (30 %)
<!-- poids 4 -->
- ✅ Superviseur du serveur.
- ✅ Redémarrages programmés, avec avertissements.
- ✅ Dossier de chaque joueur (avertissements, notes, temps de jeu).
- ⏳ Notre nouveau menu admin en jeu.
- ⏳ Panneau web local.
- ⏳ Comptes admin.
- ⏳ Processeur et mémoire du serveur.
- ⏳ Bans temporaires, liste blanche.
- ⏳ Bot Discord.
- ⏳ Journal des actions des admins.

## 22. Ajouter du contenu (recherche) (0 %)
<!-- poids 3 -->
- 🔧 Comprendre les archives du jeu : tout listé, les modèles reconnus par le jeu (278 175 objets, 2 715 personnages).
- ⏳ Remplacer des textures.
- ⏳ Ajouter des véhicules et des vêtements.
- ⏳ Ajouter des cartes et des intérieurs.
- ⏳ Les envoyer aux joueurs, avec un cache.

## 23. La documentation (100 %)
<!-- poids 2 -->
- ✅ Cette feuille de route publique et les annonces Discord.
- ✅ Le manuel des scripts.
- ✅ Le manuel du joueur.
- ✅ Le manuel du serveur.
- ✅ Les fonctions de GTA VI, les événements et les réglages, une page chacun.
- ✅ Des recettes pas à pas.

## 24. Les optimisations (tout du long) (44 %)
<!-- poids 3 -->
- ✅ Réglages graphiques mesurés et mis par défaut.
- ✅ Préréglages dans le launcher.
- ✅ Chargement du monde plus rapide.
- ✅ Plus de flash blanc pendant les freezes.
- ⏳ Retirer les anciens bricolages.
- ⏳ Moins de travail à chaque image, mesures avant/après.
- ⏳ Plus de gel pendant le chargement des textures.
- ⏳ Tests automatiques en jeu.
- ⏳ Une horloge précise pour les mesures de vitesse (pas de pas de 15 ms).

---

Les nouveautés, au jour le jour : [CHANGELOG.md](CHANGELOG.md)

*by Scrappy*
