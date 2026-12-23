# Nouveautés

## 18/12/2026 (nuit)
- ✅ **Launcher 3.1.2 : choix du moteur sur la page Jouer.** Deux pastilles « Tequila » et « Vodka » à côté des profils : Vodka reprend la version de ton app Vodka officielle et la suit quand elle se met à jour. Le choix se change jeu fermé et s'applique au JOUER suivant.
- ✅ **Un bouton « Par défaut » sur chaque réglage modifié.** Dès qu'une valeur diffère de celle par défaut, une petite flèche circulaire apparaît à gauche et la remet en un clic (essayé sur le cache DirectStorage).
- ✅ **Un bouton de mise à jour dans le menu, avec notification et notes de version.** Une flèche dans un cercle à côté du compte : un point violet s'allume quand une version plus récente du launcher existe, et une carte montre ses nouveautés avec « Mettre à jour » et « Plus tard » (le point reste après « Plus tard »). Sans mise à jour, le bouton cherche à la demande. Après l'installation, une carte « Nouveautés de la version X » s'affiche une fois. Essayé avec une version simulée ; la vraie mise à jour se vérifiera à la prochaine publication.
- ✅ **De vraies icônes et des boutons retravaillés.** Les icônes viennent de la bibliothèque Phosphor Icons (licence MIT) à la place de dessins à la main ; les cartes Discord et « Me soutenir » ont un dégradé, une pastille d'icône et une flèche qui glisse au survol. Le bouton de soutien ouvre la page Buy Me a Coffee.
- ✅ **Launcher 3.1.2 : plus aucun nom de moteur à l'écran.** La barre latérale, la pastille de l'accueil, la ligne du bas, les étapes de préparation, les réglages et les messages parlent du « moteur », sans nom ni numéro de version. Les 142 tests du launcher passent.
- ✅ **Nouveau choix de test dans Paramètres › Avancé : « Aucun mod chargé (test) ».** Il sert à mesurer si les mods ralentissent le jeu. Par défaut rien ne change ; les textes des réglages « Pipelines gardés en RAM » et « Optimisations du processeur avec les mods » disent maintenant ce que nos mesures ont montré.
- ✅ **Le cache des ressources du serveur est chiffré.** Chaque fichier reçu du serveur est stocké chiffré (ChaCha20-Poly1305), avec une clé protégée par ton compte Windows. Le jeu le lit directement en mémoire ; un fichier modifié à la main est refusé et retéléchargé. Les anciens caches se chiffrent tout seuls, une seule fois, avec une progression affichée. Testé sur 2 211 fichiers.
- ✅ **Les réglages et l'état du launcher sont chiffrés** avec ton compte Windows : on ne peut plus les lire ni les copier d'une machine à l'autre.
- ✅ **Mise à jour automatique du launcher testée de bout en bout (3.0.9 vers 3.1.1).** Les joueurs de l'édition Solo n'ont rien à réinstaller : le launcher vérifie la signature de l'admin, se remplace et redémarre.
- ✅ **Notre moteur Tequila est livré aux installations existantes.** Un launcher mis à jour sans dossier moteur télécharge notre moteur (environ 19 Mo, signature vérifiée) au lieu de l'ancien Vodka, puis supprime l'ancien Vodka en gardant sauvegardes et réglages. Testé sur un profil neuf : le jeu démarre en solo sous Tequila.
- ✅ **Un dossier d'installation propre et protégé.** Après l'installation, on ne voit plus que le launcher : le moteur, le mod et les fichiers du serveur sont cachés. Le Setup les « scelle » (empreinte de chaque fichier, signée) : au clic sur JOUER et avant chaque mise à jour, le launcher vérifie que rien n'a été modifié, ajouté ou supprimé. Sinon il refuse de lancer et dit quel fichier pose problème. Il ne télécharge plus rien pour remplacer un moteur supprimé.
- ✅ **Le dossier du jeu est vérifié sur le serveur RP.** Le launcher garde une référence signée des fichiers qui peuvent changer le comportement du jeu (exécutable, DLL, scripts) et des dossiers à la racine. Un fichier modifié ou ajouté, ou un dossier comme `scripts` ou `mods`, bloque le lancement. Après une vraie mise à jour du jeu, la référence se renouvelle seule si chaque fichier changé a une signature Windows valide. Le solo reste libre.
- ✅ **Premier lancement d'un nouvel utilisateur testé de bout en bout.** Installation sur un profil vierge, assistant, préparation, connexion au serveur : le joueur reste accepté par l'anti-triche. Corrigés au passage : le moteur livré s'installe sans rien télécharger du projet Vodka, le script des composants (DLSS, Direct3D 12, FSR) ne plantait plus, un texte de l'assistant était coupé, et plusieurs textes parlaient encore de téléchargement.
- ✅ **L'image du jeu chargée par le moteur ne fait plus expulser les joueurs honnêtes.** Son nom change à chaque version du jeu ou du moteur ; la liste blanche du serveur ne l'épingle plus par son nom (le dossier du jeu est vérifié à part).
- ✅ **Reverse AC : une vraie fenêtre quand on est écarté du serveur.** Le jeu se ferme tout de suite et une fenêtre « Reverse AC » explique pourquoi : une pastille « Accès refusé », le titre, la raison dans son bloc, un bouton pour copier la raison et un bouton « Fermer ». Elle reprend le style du launcher (animations d'entrée, logo rond Reverse AC). Essayée en vraie partie.
  ![La fenêtre Reverse AC après une expulsion](site/captures/reverse-ac-expulse.jpg)
  *La fenêtre Reverse AC (raison d'exemple).*
- ✅ **L'anti-triche vérifie aussi la liste des ressources du serveur.** Le jeu envoie l'empreinte de la liste reçue et de chaque fichier du cache ; si l'un d'eux est modifié, le joueur est écarté. Un joueur honnête reste accepté (essayé en vraie partie). Les fichiers de rattrapage laissés par une mise à jour (`.old`, `.new`, `.bak`) partent en quarantaine.
- ✅ **La miniature de la barre des tâches montre notre écran de chargement.** En survolant le bouton du jeu pendant le chargement, on voit le visuel Reverse (et plus l'image de chargement de GTA) ; ensuite la vue en direct revient. C'est une image fixe : la barre n'y avance pas.
- ✅ **Un nouveau launcher, plus clair et animé.** Quatre pages au lieu de cinq : Jouer, Réglages, Mon PC, Journaux. Mon PC réunit les mises à jour, les composants et la config du PC (planification GPU, mémoire, disque, Visual C++). Sur la page Jouer, une pastille dit si tout est prêt, trois profils (Fluide, Équilibré, Qualité) règlent le jeu en un clic, et une ligne résume la dernière partie : durée, saccades de 100 ms ou plus, la pire. Le cadre du menu glisse d'une page à l'autre, les lignes apparaissent l'une après l'autre, les notifications ne cachent plus le bouton JOUER, la barre de défilement est fine, les textes et boutons sont alignés.
  ![La page Mon PC : composants, options et un bouton « Tout revérifier »](site/captures/launcher-mon-pc-composants.jpg)
  *Mon PC : les composants du launcher, du mod et du moteur au même endroit.*
  ![La config du PC : planification GPU, Visual C++, pilote NVIDIA, mémoire, disque](site/captures/launcher-mon-pc-config.jpg)
  *La config du PC, vérifiée sans que la fenêtre se fige.*
- 🔧 **Un anti-triche maison, le « mode pur » du serveur RP.** À l'entrée, le jeu envoie au serveur l'empreinte de ses fichiers (le jeu, le mod, tout ce qui peut charger du code, et les modules chargés depuis Téléchargements, Bureau, Documents, Temp). Le serveur les compare à sa liste blanche et écarte le joueur avec la raison ; sans rapport au bout de 25 secondes, il est écarté aussi. L'éditeur live (lecture et écriture de la mémoire du jeu) est refusé contre tout serveur qui n'est pas sur le PC du joueur. Les tests de code passent ; il reste à l'essayer en vrai avec une connexion. Limite : un PC piraté peut mentir sur son rapport, donc le serveur reste le seul chef (argent, inventaire, véhicules, dégâts).
- ✅ **L'anti-triche a été essayé en vraie partie.** Le jeu lit l'état de Windows (Secure Boot, mode test, débogage du noyau, liste des pilotes bloqués) et signe son rapport avec la clé du joueur et un défi du serveur (impossible de rejouer le rapport d'un autre). Le serveur peut exiger Secure Boot, refuser le mode test, etc. Essai réel : 2 secondes après l'entrée, le serveur a écarté le joueur pour « fichier non autorisé » et le jeu s'est fermé tout seul. Le serveur refuse de démarrer si sa liste de fichiers permis manque ou est vide.
- ✅ **Serveur hors ligne : le jeu ne se lance plus pour rien.** Avant toute préparation, le launcher vérifie que le serveur répond (4 secondes) ; sinon il affiche « Impossible de rejoindre : le serveur est hors ligne » et GTA reste fermé.
- ✅ **« Tout revérifier » ne fige plus le launcher.** Les vérifications de Windows (registre, pilote, mémoire, composants) se font en arrière-plan ; la page montre des emplacements le temps qu'elles finissent.
- 🔧 **Un bouton « Télécharger » pour chaque composant** (Direct3D 12, SDL3, DLSS, Streamline, FSR, MFG Unlocker, Ray Reconstruction, DLSS INT8) et « Tout télécharger » pour ce qui manque : le script vérifie l'empreinte et la signature de chaque fichier. Les boutons « Réinstaller » s'affichent ; le téléchargement d'un composant absent reste à essayer. Le moteur livré prépare aussi ses composants tout seul au premier lancement, sans passer par Vodka.
- 🔧 **La mémoire virtuelle se règle toute seule.** Si le fichier d'échange de Windows est trop petit, un bouton le règle à 16–32 Go (accord administrateur, puis redémarrage), à condition d'avoir 50 Go libres. Sur ce PC il est déjà à 32 Go : le réglage n'a pas encore été appliqué pour de vrai.
- ✅ **Tequila remplace Vodka, sans téléchargement.** Le moteur est livré avec le launcher (solo testé en jeu) : au démarrage, plus de téléchargement de Vodka ni de préparation des shaders par un autre moteur ; le launcher le dit dans son journal. Les restes de Vodka (choix de version, mise à jour du moteur) disparaissent des pages.
- 🔧 **Installer ce qui manque.** Mon PC détecte Visual C++ (Microsoft) et propose de l'installer en un clic, avec l'accord de l'administrateur de Windows. La détection est testée ; l'installation n'a pas encore été essayée.
- ⏳ **Les saccades en voiture à grande vitesse** : réglage automatique des threads de dessin appliqué, à retester en roulant vite.
- ✅ **Un éditeur en direct pour changer le jeu sans le redémarrer.** Le mod relit un fichier de règles chaque seconde (cacher ou remplacer un texte) et répond à des commandes : chercher des octets, lire, écrire, relever ce que l'écran demande. Fini la recompilation et le redémarrage à chaque essai. Local, réservé au développement. Premier résultat en jeu : les noms des onglets INFOS / PROGRESSION de la carte ont disparu en direct ; ils restent encore accessibles avec Tab / Q, ce sera la suite.
- ✅ **La légende de la carte parle de toi, plus de l'histoire.** Les textes du jeu sont remplacés à la source : « Explorer la Leonida » a disparu de la liste et de sa bulle, et la catégorie « Personnel » affiche ton pseudo au lieu de « Lucia ». Street Food est parti. 🔧 Les arrêts de bus sont revenus dans « Véhicules », et une ligne vide reste dans « Histoire » ; ⏳ ensuite : les onglets INFOS / PROGRESSION et le « $0 ».
- ✅ **Un vrai écran de chargement, plus simple et plus rapide.**
  - La préparation graphique est lue directement dans le moteur : « 54 851 / 111 984 pipelines · reste moins d'une minute », puis les ressources du serveur une par une. Plus de barre qui fait semblant.
  - Un design minimaliste : un petit bloc en bas (étape, barre fine, pourcentage, 5 points) sur les images du serveur en plein écran et en pleine qualité. Le logo violet, les astuces et le bouton des touches sont partis.
  - L'écran « Sélecteur de profil » restait bloqué sous l'écran de chargement : les appuis du mod (Maj, et X de la manette) passent maintenant : vérifié sans toucher au clavier, chargement complet en 65 s. Ça passe aussi quand le jeu n'est pas la fenêtre au premier plan (avant, il restait bloqué dès que tu faisais autre chose sur le PC) : le moteur ne lit les touches que si sa fenêtre est devant, le mod lui répond « oui, je suis devant » pendant les 2 secondes de l'appui seulement. Vérifié : jeu derrière le launcher, profil passé, dans le monde en 56 s.
- ✅ **Le serveur RP sur le Vodka officiel 0.8.1**, le même que le solo (avant, une vieille copie basée sur 0.7.6). Les compteurs de pipelines y sont retrouvés par leur code. Lancement complet testé : 100 s au lieu de 216 s.
- ✅ **Le launcher s'appelle « Reverse ».** Le mode « Serveur RP » garde son nom.
- ⏳ **Ajouté à la roadmap** : un pure mode comme FiveM contre les mods et les tricheurs, et un bouton « Télécharger » dans la page Système du launcher pour chaque composant manquant ou pas à jour.
- ✅ **Carte nettoyée : plus de Street Food ni d'arrêts de bus.** Ces points venaient de la liste de la carte du mode histoire, et le jeu les recréait toutes les 10 secondes. Ils sont maintenant envoyés hors de la carte dès qu'ils apparaissent : la carte reste libre pour les blips du serveur. Testé en jeu, ils ont disparu de la carte et de la légende.
- ✅ **Les blips des scripts sur la carte, en couleur, et ton pseudo sur ta flèche.** Les scripts posent des points sur la carte comme sur FiveM (`AddBlipForCoord`, nom, `SetBlipColour`, `RemoveBlip`) ; le jeu les effaçait tout seul, maintenant ils restent. La flèche du joueur porte son pseudo au lieu de « Lucia ». On a aussi lu toute la table des blips du jeu : 1 101 types (magasins, arrêts de bus, garages, activités, braquages…), 256 icônes et leurs couleurs. Testé : `/oxblip blue` puis `/oxblip green`, les deux points apparaissent côte à côte avec leur nom.
  ![Un point bleu et un point vert à côté de la flèche du joueur](site/captures/blips-couleurs.jpg)
  *Deux blips posés par un script, en bleu et en vert, sur la carte de pause.*
- ✅ **Toutes les animations du jeu, les animaux bien posés, et les premiers blips des scripts.**
  - **292 974 animations** dans 51 113 dictionnaires : la lecture des fichiers du jeu est terminée et tout est cherchable avec `animfind`. Exemple : `animfind yoga` en trouve 78, Jade s'assoit en tailleur.
  - **Les animaux dans le visualiseur** : la caméra se règle sur la taille de la créature (le jeu donne 1,26 × 0,85 m pour un boxer), et les petits animaux sont posés au sol sans être figés. Le chien s'assoit tout seul au lieu de rester raide.
  - 🔧 **Blips pour les scripts, comme FiveM** : `AddBlipForCoord`, le nom du blip, `SetBlipSprite` avec les styles de GTA VI, `RemoveBlip`. Le jeu les crée bien (testé avec `/oxblip`) ; reste à les voir sur la carte.
  ![« 1/78 … yoga » : Jade assise en tailleur](site/captures/explorer-yoga.jpg)
  *`animfind yoga` : une des 78 animations de yoga, trouvée dans la liste complète.*
  ![Un boxer assis, filmé à sa hauteur](site/captures/explorer-chien.jpg)
  *`spawnped` sur un chien : caméra à sa taille, il s'assoit tout seul.*
- ✅ **Les explorateurs d'objets et d'animations, avec les vrais noms du jeu.** Les modèles n'étaient que des numéros ; on a retrouvé comment le jeu fabrique ces numéros à partir des noms, et donc nommé presque tout :
  - **174 961 objets nommés** (sur 278 175), dont 13 466 accessoires utilisables : chaises, tables, bières, nourriture, outils… `propfind chair` les garde, `propnext` / `propprev` les fait défiler, chacun posé au sol devant le personnage avec son nom (« 1/230 prop_am_chair_arm_01a »).
  - **Les animations avec leur nom**, lues dans les fichiers du jeu (des dizaines de milliers, la liste se termine) : `animfind kneel inspect` les cherche par mots, l'animation se joue tout de suite en boucle, `stopanim` l'arrête. Il y en a plus de 3 000 de danse, 4 000 pour fumer, 6 400 avec le téléphone.
  - **Les scénarios du jeu** (`scenario`) : bras croisés, canette en main, mains jointes, main sur la tête… les gestes que font les passants, l'objet apparaît tout seul. La base d'un futur menu d'emotes, sans rien télécharger.
  - **Véhicules, personnages et animaux nommés** : `spawnveh buffalo6` fait apparaître la Buffalo ; 2 497 personnages et 330 animaux ont leur nom (chiens, cerfs, panthères, oiseaux, poissons…).
  ![« 1/3 … kneel@inspect … » : le personnage accroupi inspecte le sol](site/captures/explorer-animfind.jpg)
  *`animfind kneel inspect female base` : l'animation est trouvée par son nom et jouée aussitôt.*
  ![« 1/230 prop_am_chair_arm_01a posé devant toi »](site/captures/explorer-propfind.jpg)
  *`propfind chair` : le premier des 230 fauteuils et chaises du jeu, posé au sol.*
  ![Les bras croisés, un scénario du jeu](site/captures/explorer-scenario.jpg)
  *`scenario 6` : les bras croisés, un des gestes des passants.*
- ✅ **Le visualiseur de personnages a sa caméra, et le serveur passe en plein jour.** Quand on fait apparaître un personnage pour le regarder, il prend notre place et une caméra le filme de face (plus de cinématique automatique de GTA qui part dans tous les sens). Le serveur peut maintenant figer l'heure (midi) et garder le soleil pour tout le monde, réglé dans `server.cfg`. La revue de tous les personnages du jeu (2 715, animaux compris) tourne à la plage, une photo par personnage.

  ![Les 16 premiers personnages du jeu, photographiés à la plage](site/captures/explorer-pedcycle-plage.jpg)
- ✅ **Nouvel ordre de travail : d'abord tout connaître du jeu.** On se perdait en commençant des chantiers partout. Maintenant : l'inventaire complet du moteur, puis des outils pour tout voir, puis la base Reverse Roleplay reprise ressource par ressource, une à la fois. Premiers résultats, tirés des fichiers et de la mémoire du jeu :
  - **Les modèles** : 278 175 objets de la carte, 2 715 personnages, et le jeu confirme lui-même ce qui est quoi (2 713 personnages, 45 501 objets prêts tout de suite).
  - **318 véhicules avec leur vrai nom** (marque et modèle) : 226 voitures, 32 bateaux, 20 motos, 12 hélicoptères, 11 avions, 7 urgences, 7 vélos, 3 quads.
  - **27 114 objets du jeu, dont 131 armes, avec leur nom** : nourriture et boissons, cigarettes, sacs, documents, accessoires d'armes, couleurs… La base de notre inventaire.
  - **Premiers outils de la console F8** : faire apparaître un véhicule ou un personnage par son numéro (le personnage arrive habillé avec une tenue du jeu, sinon il était invisible), écrire les listes. Parmi les « personnages » il y a aussi des animaux.
  ![Un personnage du jeu affiché par son numéro](site/captures/explorer-spawnped.jpg)
  *`spawnped 00877b07824e6d74` : un homme en salopette apparaît devant Jade, habillé et immobile.*
- ✅ **Le cœur du framework RP est complet.** Deux derniers morceaux :
  - **Les droits selon le métier et le gang.** Une commande peut être réservée à un métier, à partir d'un grade, seulement en service, ou à un gang, en une ligne (`RRP_CommandeMetier`). Testé avec Jade, pizzaiolo : en service `/pizza_promo` lance « Promo lancée : -20 % ce soir ! » ; hors service, « Tu n'as pas le droit d'utiliser cette commande. »
  - **Les listes partagées.** Les objets de notre inventaire sont aussi ceux que voient les scripts QBCore (labels, poids, images). Avant, la liste était vide parce que tous les objets d'origine étaient désactivés dans notre base ; maintenant `/listes` compte 13 objets, 23 métiers, 7 gangs et 729 véhicules.
  ![« Tu n'as pas le droit d'utiliser cette commande »](site/captures/droits-metier.jpg)
  *Jade hors service : la commande réservée aux pizzaiolos en service lui est refusée.*
- ✅ **Le même argent partout.** `/argent` affiche maintenant ce que montre le HUD (le liquide et la banque du personnage), même chose pour les scripts qui demandent ou donnent de l'argent. Testé avec Jade : « Liquide : 0 $ - Banque : 25560 $ - Métier : pizzeria », comme le HUD.
- ✅ **ox_lib : zones, points, menu au clavier et commandes.** Une zone prévient quand on entre et quand on sort ; un point montre « [E] … » quand on est tout près ; le menu au clavier se pilote aux flèches et à Entrée ; `lib.addCommand` crée une commande avec son aide et ses paramètres. Testé avec Jade : « Entrée : sphère », « Sortie : sphère » en marchant, « Margherita » choisie au clavier, `/ox_cmd bonjour` répond « Tu as dit : bonjour ».
  ![« Sortie : sphère »](site/captures/oxlib-zone.jpg)
  *`/ox_zone` : Jade sort de la sphère en marchant, la zone le signale aussitôt.*
- ✅ **Créateur de personnage : plus de corps invisible.** « Tout au hasard » cliqué plusieurs fois très vite, ou « Un visage au hasard », pouvaient laisser le personnage sans corps (seuls les yeux et les dents restaient). Les changements se font maintenant un par un (seul le dernier clic compte) et le visage est remis sur le personnage refait en entier. Testé : 4 clics rapides sur « Tout au hasard », homme âgé, 6 visages au hasard d'affilée, le corps reste toujours là.
  ![Le créateur après plusieurs visages au hasard](site/captures/createur-hasard.jpg)
  *Après une série de clics rapides : le personnage est entier.*
- ✅ **La documentation est complète.** Quatre nouveaux guides, en plus du manuel des scripts : le **manuel du joueur** (lancer le jeu, créer son personnage, les touches, le HUD, toutes les commandes du chat, manger et boire, travailler), le **manuel du serveur** (démarrer, chaque réglage de server.cfg, l'équipe et ses droits, les ressources, les commandes de la console, ouvrir le serveur à des amis, les sauvegardes), une page avec **toutes les fonctions du jeu** utilisables par les scripts et une page des **événements**, et des **recettes pas à pas** : ajouter quelque chose à manger, créer un métier, une commande réservée à un métier, un lieu d'apparition, un menu ox_lib, réagir à une mort. *(Des textes, donc pas de capture cette fois.)*
- ✅ **ox_lib marche en jeu.** Les outils les plus utilisés par les scripts FiveM tournent maintenant pour de vrai : questions au serveur (`lib.callback`), notifications, barre de progression, menu contextuel, fenêtre de saisie, fenêtre d'alerte, texte d'aide à l'écran, et la recherche du personnage le plus proche. Le tout en français (« Appuie sur X pour annuler », boutons Annuler / Confirmer). Pour y arriver, le moteur fait maintenant comme FiveM sur quatre points : les commandes et les fonctions partagées entre ressources (`exports`) peuvent attendre (`Wait`), `Citizen.CreateThreadNow` et `msgpack` existent, et la liste des personnages et véhicules autour (`GetGamePool`) est disponible. Une ressource d'exemple, `rrp-exemple-oxlib`, montre chaque outil avec une commande (`/ox_menu`, `/ox_barre`, `/ox_saisie`…). Testé avec Jade : le serveur répond « Tu es Scrappy, 1 joueur(s) en ville », la barre va au bout puis « Pizza prête ! », la saisie renvoie « Noah veut 1 pizza(s) ».
  ![Le menu contextuel ox_lib : Pizzeria](site/captures/oxlib-menu.jpg)
  *`/ox_menu` : un menu ox_lib, cliquer « Prendre son service » lance l'action.*
  ![La fenêtre de saisie ox_lib : Commande](site/captures/oxlib-saisie.jpg)
  *`/ox_saisie` : une fenêtre avec un nom et un nombre, la réponse revient au script.*
  ![Le texte d'aide : [E] Ouvrir la pizzeria](site/captures/oxlib-aide.jpg)
  *`/ox_aide` : le petit texte d'aide à droite de l'écran.*
- ✅ **Le stress.** Un 4e anneau dans le HUD, qui n'apparaît que si on est stressé et passe au rouge à partir de 80. Le stress redescend tout seul (1 point toutes les 2 minutes) ; une barre de chocolat ou un thé le calment. Les scripts QBCore qui donnent du stress marchent tels quels (mêmes événements que leur HUD). Rouler à plus de 160 km/h en fait monter, pas encore essayé en jeu. Testé avec Jade : stress 85 (rouge), un chocolat, 77 (orange), puis 75 quatre minutes plus tard.
  ![L'anneau du stress, avant et après le chocolat](site/captures/stress-avant-apres.jpg)
  *À droite des anneaux : le stress à 85 (rouge), puis 77 après une barre de chocolat.*
- ✅ **Manger et boire.** La faim et la soif baissent doucement (toutes les 5 minutes, environ 6 heures pour avoir faim) et se voient dans les anneaux du HUD, qui passent en rouge quand c'est bas. On mange et on boit avec `/utiliser burger`, `/utiliser eau`… : pain, sandwich, burger, part de pizza, eau, soda, café. Chaque objet dit ce qu'il redonne, dans une liste facile à compléter. L'inventaire est maintenant **à chaque personnage** (Jade et Noah n'ont pas les mêmes poches). L'équipe a `/besoins ID faim soif` pour remettre quelqu'un d'aplomb. Testé avec Jade : faim 15 et soif 30, un burger et une bouteille d'eau, elle remonte à 65 et 70.
  ![Les anneaux du HUD avant et après le repas](site/captures/faim-avant-apres.jpg)
  *Avant (soif 30, faim 15 en rouge) et après un burger et une bouteille d'eau.*
  ![« Tu as bu : Bouteille d'eau »](site/captures/manger-boire.jpg)
  *`/utiliser eau` : la bouteille est bue et retirée de l'inventaire.*
- ✅ **Les gangs.** Un admin place un joueur dans un gang avec son rang (`/setgang 1 vagos 2`) ; le joueur voit le sien avec `/gang`, et le HUD l'affiche sous le métier (rien pour qui n'en a pas). Les gangs et leurs rangs viennent de notre ancienne base (`qb-core/shared/gangs.lua`).
  ![Le HUD : métier et gang, sous l'argent](site/captures/gang-hud.jpg)
  *Jade, pizzaiolo le jour et membre d'un gang : les deux s'affichent dans le HUD.*
- ✅ **Métiers, service et paie.** Un admin donne un métier et un grade (`/setjob 1 pizzeria 2`) : le HUD affiche aussitôt « Pizzeria · Pizzaiolo ». Le joueur prend ou quitte son service avec `/service`. La paie tombe à la banque toutes les 10 minutes, selon le grade (70 $ pour un pizzaiolo), et seulement en service pour les métiers qui le demandent : elle ne partait jamais avant. Testé avec Jade : 25 000 $, puis 25 070 $ dix minutes après.
  ![Pizzaiolo en service : 25 070 $ à la banque](site/captures/paie-pizzeria.jpg)
  *Dix minutes de service : la paie de pizzaiolo arrive à la banque.*
- ✅ **Les messages du serveur en français**, et sous la boîte d'argent du HUD (avant, ils arrivaient en anglais et en partie cachés derrière).
  ![« Vous êtes désormais en service ! » sous le HUD](site/captures/notif-sous-hud.jpg)
  *`/service` : la réponse en français, bien visible sous l'argent et le métier.*
- ✅ **Les commandes des scripts marchent dans le chat.** Une commande faite par un script côté joueur (`/service`, `/hud`…) répondait « Commande inconnue » dans le chat T : elle se lance maintenant, comme sur FiveM.
- ✅ **Habillé même après un grand trajet.** En arrivant au centre-ville, Jade apparaissait parfois en tenue de base (le quartier se charge pendant la remise de l'apparence) : sa tenue est remise une fois arrivée.

## 18/12/2026 (soir, suite)
- ✅ **Sauvegarde au départ vérifiée.** Jade téléportée au centre-ville, quelques pas, on quitte : la base de données garde bien le centre-ville, et « Dernière position » l'y ramène. Le personnage est aussi sauvé toutes les 5 minutes.
- ✅ **Choisir où apparaître.** Dans le choix du personnage, JOUER demande maintenant « Où apparaître ? » : là où on s'était arrêté, ou un lieu du serveur (le porche, la plage, le centre-ville). Le serveur choisit ses lieux dans server.cfg (`rrp_lieux`, ou `off` pour ne pas proposer de choix). Testé avec Jade : « La plage », elle arrive sur le sable face aux tours, avec sa tenue.
  ![Où apparaître ? Dernière position, le porche, la plage, le centre-ville](site/captures/choix-lieu.jpg)
  *Après JOUER : choisir son lieu d'arrivée.*
  ![Jade arrivée à la plage](site/captures/apparition-plage.jpg)
  *« La plage » choisie : arrivée sur le sable, la ville derrière.*
- ✅ **Annuler dans `/apparence`.** Un bouton « Annuler » à côté de « Terminer » : on peut tout essayer (même « Tout au hasard » ou changer de corps), puis revenir exactement à l'apparence d'avant, sans rien enregistrer. Testé sur Jade : tenue au hasard, Annuler, elle revient avec sa casquette, ses tresses et sa jupe.
  ![Le créateur ouvert par /apparence, avec Annuler et Terminer](site/captures/apparence-annuler.jpg)
  *`/apparence` : « Annuler » (en bas à droite) remet l'apparence d'avant.*
- ✅ **F8 enfin lisible.** Les statistiques du moteur (images par seconde, envoi au GPU, mémoire des cartes), répétées toutes les 5 secondes, ne défilent plus dans F8 : on y voit les messages des scripts (connexion, apparence, HUD…). Elles restent dans le journal complet (« Ouvrir le journal »). Page précédente / Page suivante et la molette font remonter l'historique (avant, la console redescendait toute seule à chaque image).
  ![F8 en jeu : seulement les messages des scripts](site/captures/f8-lisible.jpg)
  *F8 en jeu : connexion, retour à la dernière position, apparence remise.*
- ✅ **Tenue toujours remise à la connexion.** Si on changeait vite de personnage avant JOUER, deux remises de l'apparence se mélangeaient et le personnage arrivait parfois en tenue de base. Maintenant la plus récente arrête l'autre. Testé en passant vite de Jade à Noah puis à Jade.
- 🔧 **Fini la minicarte et les barres de GTA.** La flèche Bas ne fait plus revenir l'interface de GTA (minicarte, heure, barres de vie en haut à gauche) : il ne reste que le HUD Reverse. Le mod lit la liste des écrans que le jeu dessine et retire ceux nommés « hud » et « minimap » dès que le jeu les remet. La carte de pause marche toujours. Testé à pied ; reste la voiture et les aides « F » du jeu. F8 `rrp_hud_jeu` les remet pour comparer.
  ![Flèche Bas pressée : plus rien de GTA à l'écran](site/captures/sans-hud-gta.jpg)
  *Flèche Bas pressée : seul le HUD Reverse reste (en haut à droite).*
- ✅ **La couleur des cheveux.** Une nouvelle ligne « Couleur des cheveux » dans l'étape Cheveux : châtain, roux, blond… Les couleurs viennent des passants (le jeu range chaque couleur à part, retrouvée par son nom). Gardée avec le personnage.
  ![Couleur des cheveux dans le créateur](site/captures/couleur-cheveux.jpg)
  *Les tresses de Jade passées en blond, la casquette et la tenue gardées.*
- 🔧 **Et le reste de la pilosité.** Couleur de la barbe, des sourcils, des cils, des poils ; moustache, poils des jambes et des aisselles, ongles des pieds. Le jeu les accepte, mais les couleurs apprises pour l'instant sont surtout foncées : à revoir quand le mod en aura vu plus.
- ✅ **« /apparence » repart de ton personnage.** Le créateur rouvert garde ta tenue et tes vêtements ; avant, changer une couleur remettait la tenue de base.
- ✅ **Chaque personnage repart là où il s'était arrêté.** Avant, tout le monde réapparaissait au même porche : la position gardée était écrasée à la connexion. Un personnage neuf commence toujours à l'arrivée.
  ![Jade retrouvée sur la plage où elle s'était déconnectée](site/captures/retour-position.jpg)
  *Jade, déconnectée sur la plage, y revient après avoir relancé le jeu et le serveur.*
- ✅ **Les vêtements pièce par pièce.** Dans l'étape « Tenue » du créateur, après la tenue complète, une liste « Pièce par pièce » : chapeau, haut, débardeur, chemise, hoodie, pantalon, short, jupe, robe, chaussures, collier, montre, bracelet… On change un vêtement sans toucher au reste, et tout est gardé avec le personnage (choix du personnage, arrivée en ville).
  ![Vêtements pièce par pièce dans le créateur](site/captures/createur-vetements.jpg)
  *Une casquette, un débardeur camouflage, une jupe rayée et un collier, choisis un par un.*
- ✅ **Seulement des vêtements qui vont.** Les listes viennent des 40 tenues de chaque corps de base (femme et homme, 3 âges), relevées dans le jeu : 810 vêtements en tout. Une jupe remplace un pantalon ou un short (testé).
- ✅ **Fini le corps invisible en changeant plusieurs vêtements d'affilée.** Chaque changement repart de la tenue complète et remet tous tes choix d'un coup (le jeu perdait la peau du personnage quand on empilait les pièces). Testé : pantalon, jupe, casquette, débardeur, chaussures et collier à la suite, puis le personnage retrouvé intact au choix du personnage et en ville.

## 18/12/2026 (soir)
- ✅ **Le choix du personnage.** En arrivant, on voit ses personnages (jusqu'à 4) : un clic montre le personnage en vrai devant la caméra, avec son métier, sa banque et son argent liquide. « Jouer » entre en ville avec lui, « Nouveau » ouvre la création, et la poubelle supprime (deuxième clic sur la coche pour confirmer : c'est définitif). Le premier personnage d'un joueur ouvre directement la création.
  ![Choix du personnage](site/captures/choix-personnage.jpg)
  *Deux personnages sur le compte : un clic sur le 2 et il apparaît.*
- ✅ **La date de naissance se tape au clavier** : trois cases jour / mois / année qui passent toutes seules à la suivante, avec l'âge affiché (16 à 80 ans). L'ancien calendrier ne prenait pas les chiffres en jeu et décalait d'un jour.
- ✅ **Le personnage garde son visage après « Terminer ».** Le corps disparaissait en remettant l'apparence : elle est maintenant remise pièce par pièce, comme dans le créateur. Testé : un nouveau personnage créé, quitté, retrouvé intact dans la liste.
- ✅ Le logo RV s'affiche dans le créateur, et l'accueil dit « Bienvenue » avec ton pseudo.

## 18/12/2026 (nuit, suite)
- ✅ **Le HUD de Reverse Roleplay.** Repris du HUD de la base Reverse, aux couleurs violettes du serveur, en ressource `rrp-hud` :
  - en bas à droite, une capsule avec la **vie**, l'**armure** (quand on en a), la **soif** et la **faim** (celles du framework), qui clignotent quand elles sont basses ; le **micro** s'y ajoutera avec la voix ;
  - en haut à droite, l'**argent liquide**, la **banque** (avec « + 120 $ » ou « − 50 $ » quelques secondes à chaque changement) et le **métier** ;
  - en voiture, un **compteur** en bas au centre : la vitesse en km/h et l'état du moteur ;
  - `/hud` pour le cacher, `/cinema` pour des bandes noires sans HUD ; il se cache tout seul dans le créateur de personnage.
  ![HUD Reverse Roleplay en voiture](site/captures/hud-reverse.jpg)
  *En voiture sur la plage : compteur, argent et métier, vie, soif et faim.*
- 🔧 La minicarte et les barres de GTA reviennent encore en voiture ou avec la flèche Bas : on cherche comment les couper pour de bon.


## 18/12/2026 (nuit)
- ✅ **Le créateur de personnage, en 5 étapes.** Plus de liste de passants : on choisit **femme ou homme** et un **âge** (jeune, jeune 2, âgé), puis les **parents** (une mère, un père, de qui tu tiens la peau et les yeux), les **détails du visage** pièce par pièce (teint, forme, menton, yeux, dents, cils), les **cheveux, sourcils et barbe**, la **pilosité et les ongles**, et enfin une **tenue complète** du jeu (ton visage et tes cheveux restent par-dessus). « Tout au hasard » fait un personnage entier en un clic. À gauche, les étapes numérotées ; en bas, « Précédent / Suivant ». On tourne le personnage à la souris, la molette zoome et la caméra se place toute seule sur le visage ou le corps selon l'étape.
  ![Créateur de personnage, étape Corps](site/captures/createur-perso.jpg)
  *Étape 1 : une femme « jeune 2 », tirée au hasard.*
  ![Créateur de personnage, étape Parents](site/captures/createur-parents.jpg)
  *Étape 2 : une mère et un père au hasard, le visage suit.*
- ✅ **Des visages cohérents, appris en jeu.** Dans GTA VI, un personnage est un puzzle de pièces (peau, tête, yeux, dents, cheveux…). Le mod regarde les passants autour du joueur et retient leurs visages complets, rangés par sexe : 101 visages sont livrés avec le mod, et la liste grandit en jouant. Les passants nudistes sont écartés (leur corps est une seule pièce que tout vêtement efface).
- ✅ **Plus de corps invisible.** Testé en jeu : une tête de l'autre sexe ou certaines pièces font disparaître le corps. La forme du visage vient donc toujours du parent du même sexe. Et si le jeu refuse une pièce, le créateur refait tout seul le personnage proprement, sans elle, et ne la propose plus.
- ✅ Les cases à numéro se vident au clic : on tape directement le numéro voulu.
- 🔧 Changer un seul vêtement (juste le t-shirt) efface encore le corps : pour l'instant, on choisit des tenues complètes.


## 17/12/2026 (après-midi)
- ✅ **L'activité Discord « Joue à Reverse GTA VI ».** Pendant que tu joues, ton profil Discord montre « Serveur Rôleplay Privée · Développé par Scrappy » avec le nombre de joueurs (« 1 sur 16 »), notre logo, le temps de jeu et un bouton « Voir la progression » qui ouvre cette page (le bouton se voit depuis le profil des autres, pas le tien : règle de Discord). Le mod parle seulement à l'application Discord de ton PC, rien ne part sur internet et l'adresse du serveur n'est jamais envoyée. Vérifié en jeu.
- ✅ **Un vrai chargement, sans rien appuyer.** L'écran « choisis ton profil, maintiens Maj » passe tout seul : le mod repère quand le jeu l'affiche et appuie sur A d'une manette virtuelle pendant 2 s (aucune touche du clavier simulée). La barre suit maintenant les vraies étapes, dès le lancement : démarrage du jeu, connexion au serveur, chargement de la ville, préparation de ton personnage, arrivée. Le mod mesure la durée de chaque étape et s'en sert au lancement suivant : la barre avance régulièrement au lieu de rester à 0 % puis de filer d'un coup. Les images de fond sont des plans du jeu, pris par sa caméra cinématique, et l'écran se recompile maintenant depuis ses sources React. Vérifié en jeu deux fois : profil passé sans Maj, barre 14 → 27 → 41 → 59 → 72 → 84 → 92 %, puis le monde.
  ![Barre de chargement qui suit les vraies étapes](site/captures/chargement-progression.jpg)
  *La ville se charge : 50 %, avec une image du jeu en fond.*
- ✅ **On peut cliquer sur l'écran de chargement**, comme sur FiveM : le bouton « Touches » ouvre la liste des commandes du serveur, et le jeu derrière ne reçoit ni la souris ni les commandes pendant le chargement. Vérifié en jeu.
  ![Liste des touches ouverte pendant le chargement](site/captures/chargement-touches.jpg)
  *Un clic sur « Touches » pendant le chargement.*
- ✅ **La fenêtre du jeu à notre nom** : « Reverse GTA VI » au lieu de « Americas \| larp 38 fps… », avec notre logo, dans la barre des tâches et Alt-Tab. Vérifié en jeu.
- ✅ **L'écran de chargement de la base Reverse, en jeu.** On reprend bLoadingScreen, l'écran React de la base Reverse sur FiveM, aux couleurs de Reverse Roleplay : logo et nom en haut, diaporama d'images en fond, la carte « Chargement de Reverse Roleplay » avec l'étape et le pourcentage, les astuces à droite et la liste des touches (F1). Le jeu lui envoie les mêmes messages que FiveM. Tout se règle dans `html/config.json` (nom, couleur, images, touches, astuces, musiques), sans site extérieur. Vérifié en jeu : diaporama, barre de 0 % à 94 %, puis fondu à l'arrivée.
  ![Écran de chargement de la base Reverse](site/captures/ecran-chargement.jpg)
  *L'écran de la base Reverse pendant le chargement de la ville.*
- ✅ **Les pages NUI ne disparaissent plus quand on appuie sur la touche Windows.** Le mod cachait les pages (notifications, chat, console F8) dès que le jeu n'était plus la fenêtre active. Elles restent maintenant collées au jeu : visibles avec le menu Démarrer ouvert, rangées derrière une autre application avec lui, cachées seulement si le jeu est réduit. Vérifié en jeu avec une notification /job et la console F8.
  ![Notification restée affichée avec le menu Démarrer](site/captures/nui-touche-windows.jpg)
  *Le menu Démarrer est ouvert (flouté) : la notification reste en haut à droite.*
- ✅ **Notre écran de chargement, comme FiveM.** Plus d'écran de chargement de GTA : dès le démarrage du jeu, la ressource `rrp-loadscreen` (une page web) le recouvre, avec le logo Reverse Roleplay, des astuces qui défilent, l'étape en cours (« Chargement de la ville… », « Préparation de ton personnage… », « Arrivée au point d'apparition… ») et une barre de progression avec le pourcentage. Il reste affiché jusqu'à ce que le joueur soit à son point d'apparition, puis disparaît en fondu. La page reçoit les mêmes messages que sur FiveM (`loadProgress`), l'admin peut changer l'image et le logo. Vérifié en jeu de bout en bout : 9 % au démarrage, 100 % puis fondu à l'arrivée sur la terrasse.
  ![Écran de chargement Reverse Roleplay](site/captures/ecran-chargement.jpg)
  *Notre écran pendant le chargement de la ville, à la place de celui de GTA.*
- ✅ **Plus d'astuces du jeu en RP.** Le panneau d'astuces à gauche (« Appuyez sur Ctrl pour nager plus vite… ») est coupé : le mod éteint les réglages « aide » et « astuces » du jeu, trouvés dans sa table de réglages d'affichage. Le Solo n'est pas touché. Vérifié en jeu : 30 s de nage devant la maison de Jason, sous l'eau et en surface, sans l'astuce à gauche (seule la touche « Plonger » reste).
  ![Nage sans astuce](site/captures/nage-sans-astuce.jpg)
  *Plus de panneau « Appuyez sur Ctrl pour nager plus vite » à gauche.*
- 🔧 **Les restrictions de la maison de Jason** : l'histoire fait de la maison la première « planque » de Jason (puis le motel, etc.), et chaque planque a son message de restrictions. Ces messages passent par le même panneau d'aide que les astuces, coupé en RP. À confirmer en jouant (le monde RP est vidé de ses voitures, le vol n'a pas pu être testé).
- ✅ **Nos propres notifications (rrp-notify)**, en page web comme sur FiveM : titre, texte, 4 types (info, succès, erreur, attention), une vingtaine d'icônes dessinées pour Reverse Roleplay (argent, banque, voiture, clé, téléphone, police, médecin…) ou une image au choix, durée avec barre de temps, et un compteur « x2 » au lieu de doubler une notification. qb-core et ox_lib passent maintenant par elles. Elles s'affichent en jeu (bienvenue à l'arrivée, /job…). Le bug venait des pages web du jeu : une page qui ne prend pas toute la largeur de l'écran montrait le mauvais morceau d'elle-même, donc rien. Corrigé pour toutes les pages NUI.
  ![Notification Reverse Roleplay en jeu](site/captures/notifications-rrp.jpg)
  *Notre notification de bienvenue en haut à droite, avec l'icône Reverse Roleplay et la barre de temps.*
- 🔧 **Le nom du lieu en bas à gauche (« Maison de Jason ») coupé** : le mod éteint d'autres réglages d'affichage du jeu. Sur 4 allers-retours à la maison, il n'est plus apparu. Encore à confirmer en jouant, et à vérifier que le radar reste.
- **Plus de notifications de progression de l'histoire en RP.** Le jeu n'affiche plus « compétence en hausse », « objet ramassé », les objectifs de mission ni les activités. Le mod coupe l'interrupteur général que le jeu lit pour ces messages, comme si on décochait l'option dans les paramètres. Cela touche seulement les réglages du RP : le Solo n'est pas touché. Vérifié dans le journal du jeu (option active avant, coupée ensuite) ; arrivée en jeu normale, aucun plantage.

## 17/12/2026 (matin)
- **Le code du mod fait le grand tri : 4 100 lignes de tests en moins.** Sur environ 70 réglages de développement, ne restent que ceux du launcher. Les autres sont partis avec leur code (pilote de tests automatiques, enregistreurs, sondes de recherche, essais abandonnés), ou sont devenus des valeurs fixes quand ils servaient vraiment (par exemple 20 s avant de réapparaître). Même comportement en jeu, mais un mod plus léger, plus simple à relire, et rien qu'un joueur puisse réactiver chez lui. Vérifié : aucune alerte à la compilation, tous les tests passent, et le jeu démarre normalement (arrivée, pages NUI, scripts de l'histoire bloqués).
- **Grand ménage : tout ce qui servait aux tests est retiré.** Le panneau d'essai F3, la touche F2 « ma position » et les messages de diagnostic au spawn ne sont plus là ; dans le mod, une vingtaine d'interrupteurs de test (coups simulés, mort forcée, voiture d'essai, sondes de recherche) sont partis aussi. Le but : une base propre et stable avant d'attaquer le serveur. Rien n'est perdu, c'est archivé à part. Vérifié en jeu : arrivée, menu F4, voiture sortie du menu et console F8 marchent comme avant.
  ![Une voiture sortie du menu F4 après le ménage : tout marche comme avant](site/captures/voiture-menu.jpg)
- **Le serveur garde la main sur les réglages du mod** : en ligne, un réglage qui ne vient pas du launcher est ignoré (et noté dans le journal), sauf si le serveur autorise les tests avec `setr rrp_tests true`. Un joueur ne peut donc pas s'activer un outil de développement tout seul.
- **Panneau NUI parfois invisible : corrigé.** Après certaines manipulations (Alt-Tab, outil de capture, console), Chromium croyait la page cachée et ne la dessinait plus : F3 prenait la souris mais rien ne s'affichait. Le mod remet maintenant la page visible dès qu'elle reçoit le focus et quand le jeu revient au premier plan. Testé en filmant l'écran : F3, console F8 puis F3, retour depuis le launcher, le panneau s'affiche à chaque fois.
- **Codes de triche du jeu coupés** pour tous les joueurs, décidé par le serveur : `set rrp_cheats false` dans server.cfg (c'est le réglage par défaut ; `true` les rend). Le mod empêche le jeu d'enregistrer les combinaisons de touches, sans toucher au reste. Vérifié dans le journal du jeu ; un vrai code reste à essayer.
- **Caméra bloquée après plusieurs ouvertures de page NUI : corrigé.** Le panneau d'essai s'ouvrait avec F6, qui est aussi la touche de l'émulateur pour verrouiller ou libérer la souris. Chaque ouverture basculait donc la souris. Le panneau s'ouvre maintenant avec **F3**, et « ma position » passe de F7 à **F2** (F7 = vue à la première personne de l'émulateur). Testé : 5 ouvertures/fermetures rapides, la caméra tourne toujours.
- **F5 et F6 n'arrivent plus à l'émulateur** (marche forcée, verrou de la souris) : un script peut s'en servir sans rien casser. Testé : F6 trois fois de suite, la souris reste au jeu.
- Le journal prévient quand un script choisit une autre touche de l'émulateur (F7, F9, F10).
- **Les pages NUI ne volent plus le premier plan** : cliquer dans une page ne fait plus sortir le jeu de l'avant-plan, et le clavier va à la page pendant qu'elle a le focus (Échap la ferme). Les touches relâchées reviennent toujours au jeu, pour qu'aucune ne reste « enfoncée ».
- Le launcher remet tout seul un fichier du mod qui manquait (la NUI ne se lançait plus après un nettoyage).

## 17/12/2026 (nuit, suite)
- **Les pages web en jeu (NUI) marchent**, comme sur FiveM : une ressource donne sa page avec `ui_page`, le Lua lui parle avec `SendNUIMessage`, la page répond avec `fetch('https://ressource/nom')` vers `RegisterNUICallback`, et `SetNuiFocus` lui donne la souris et le clavier. Le moteur est WebView2 (le Chromium déjà dans Windows : rien à installer). Testé en jeu avec un panneau d'essai (F3 aujourd'hui) : ouverture, bouton « Ma position » qui interroge le jeu, fermeture.
- **Pas de ralentissement** : chaque page ne couvre que ce qu'elle affiche vraiment (une page vide ne coûte rien). Pendant qu'une page a le focus, la caméra ne bouge plus ; à la fermeture, la souris revient au jeu et le curseur disparaît.
- `coords` s'affiche maintenant dans une petite barre propre en bas de l'écran.

## 17/12/2026 (nuit)
- **Touches des scripts** : `RegisterKeyMapping` marche comme sur FiveM. Premier exemple : **F7** affiche ta position. Les touches `bind` marchent aussi avec la nouvelle console.
- **Départ d'un joueur corrigé** : qb-core plantait quand un joueur partait (son nom n'était déjà plus connu). Maintenant le joueur qui part garde son nom et sa licence pendant `playerDropped`, et son personnage est bien sauvé.
- Les scripts savent quelle arme le joueur a en main (`GetCurrentPedWeapon`), avec la vraie fonction de GTA VI. Ils peuvent aussi surveiller un réglage du serveur (`AddConvarChangeListener`, utilisé par ox_lib).
- **La base de données démarre toute seule** avec le serveur : plus besoin de lancer XAMPP à la main. Les requêtes trop lentes (plus de 150 ms) sont signalées dans la console, avec la ressource qui les a faites.
- **Notre ancienne base FiveM tourne en jeu** : qb-core et ox_lib démarrent sur le serveur et dans le jeu, sans erreur. En arrivant, le joueur est connecté à qb-core, et son personnage est créé puis sauvé dans la base de données (en attendant le créateur de personnage).
- **Gros envois** : les événements de plus de 800 octets (données du personnage, listes) partent en morceaux et sont recollés à l'arrivée, jusqu'à 1 Mo.
- **Exports complets** : on peut maintenant se passer des fonctions et des objets entre ressources, comme sur FiveM (`exports['qb-core']:GetCoreObject()`).
- **Filet de sécurité** : une fonction de GTA V qui n'existe pas encore sur GTA VI ne fait plus tomber tout le script ; elle est ignorée et notée une fois dans le journal.
- Le serveur connaît la position de chaque joueur pour les scripts (`GetPlayerPed`, `GetEntityCoords`).
- Les repaires des missions de l'histoire (`compound*`) sont de nouveau bloqués : ils avaient sauté par erreur de la liste.

## 16/12/2026 (nuit)
- **Base de données** : MariaDB tourne en local (seulement sur ce PC) et le serveur s'y connecte tout seul. Les scripts FiveM écrivent `MySQL.query`, `MySQL.insert.await`… comme avec oxmysql, sans rien changer. Les tables de qb-core sont créées. Tout testé sur la vraie base, y compris les tentatives d'injection SQL (bloquées).
- Les codes couleur des scripts FiveM (`^1`, `^2`…) ne s'affichent plus en clair dans la console du serveur.
- **Outils de dev comme FiveM** : `coords` affiche ta position et ton cap en continu, `copycoords` la copie (formats `vector4`, `vector3`, json, lua, ou une ligne prête pour server.cfg), `tp x y z` te téléporte (au sol si tu ne donnes pas la hauteur) et `back` te ramène. Dans la console F8 ou le chat, avec les droits du serveur. Testé en jeu.
- **Les scripts FiveM se chargent sur notre serveur** : on a pris qb-core et ox_lib de notre ancienne base FiveM pour un essai, et ils démarrent maintenant sans erreur côté serveur. Pour ça, notre moteur Lua comprend désormais les ajouts de FiveM : `json`, `promise`/`Citizen.Await`, `vector4`, la syntaxe `a?.b` et `x += 1`, les hash `` `nom` ``, les fichiers d'une autre ressource (`@ox_lib/init.lua`), `LoadResourceFile`, `GetResourceState`, `ExecuteCommand`… Reste : la base de données, le côté jeu, puis les menus en page web.
- **Sécurité** : un script ne peut pas se donner de droits (`add_ace` refusé hors de server.cfg), ne peut pas charger de code compilé, et ne peut pas appeler Internet (ça donnerait l'adresse du serveur au site appelé).
- Vérifié en jeu avec le nouveau moteur : les ressources tournent sans erreur, la mort façon FiveM et le chat marchent toujours.

## 16/12/2026 (soir)
- **Nouvelle feuille de route, bien plus détaillée** : après une étude complète de FiveM (citizenfx, OneSync, Qbox, QBCore, ox_lib, ox_target), 24 étapes et environ 250 petites tâches, cochées une à une. Le pourcentage est maintenant calculé tout seul : tâches faites et testées en jeu, divisé par le total. Résultat honnête : **23 %** (l'ancienne version disait 50 % parce qu'elle oubliait la NUI, la base de données, la voix, le téléphone, ox_lib…).
- **Plus d'intro « Vice City » à l'arrivée** : le script de l'intro est de nouveau refusé, et on passe directement du chargement au monde, avec le contrôle du personnage. Testé en jeu sur trois lancements de suite.
- **Plus de ralenti avec la roue des armes / de la radio** : mesuré en jeu, la roue faisait tourner le jeu à 16–29 % de sa vitesse ; elle ne ralentit plus rien. Pratique en multijoueur, où le temps ne doit pas ralentir pour un seul joueur. Testé en jeu.
- **Les aides du jeu (« F ») et les roues sont de nouveau affichées** : l'interface de GTA n'est plus cachée par défaut, et la minicarte et l'argent de l'histoire ne reviennent pas. Le réglage du launcher pour tout cacher existe toujours, désactivé par défaut. Reste à vérifier les aides devant chaque type d'objet.
- **Plus de sang ni de blessures quand on se relève** après être tombé à terre. Testé en jeu.
- Vidéo de présentation (mort façon FiveM, F8, resmon, chat) postée sur le Discord.

## 16/12/2026 (début de soirée)
- **La mort comme sur FiveM** : quand tu prends trop de dégâts, tu tombes à terre au lieu de mourir. Plus d'écran rouge, plus d'écran noir, et plus de réveil ailleurs avec la caméra bloquée (la mort du jeu n'allait jamais au bout sur notre serveur). Un message montre le temps qui reste ; après 20 s, **E** te relève là où tu es tombé. Testé en jeu : à terre, E, debout au même endroit, le personnage bouge normalement.
- **`/revive [ID]`** pour l'équipe : relève un joueur à terre (toi-même sans ID). Testé en jeu.
- Pour les serveurs : `set rrp_respawn_points 1` dans server.cfg fait réapparaître sur les points `rrp_spawns` au lieu de sur place. Les scripts Lua ont `RevivePlayer()` et `IsPlayerDowned()`, et l'événement `rrp:playerDied` part dès que le joueur est à terre.

## 16/12/2026 (fin d'après-midi)
- **Fini les gros flashs blancs** : l'écran devenait tout blanc pendant les freezes, de jour comme de nuit. La cause était dans le moteur Vodka : une réserve qui sert à dessiner l'image se remplissait à 100 % pendant les ralentissements, et le moteur sautait alors des étapes du dessin, dont celle qui règle la luminosité. Notre version de Vodka répartit autrement ses réserves (même total, donc rien de plus lourd pour la carte graphique). Testé en jeu : plus de 4 min à traverser toute la carte en noclip, sans flash, et la réserve ne dépasse plus la moitié.

## 16/12/2026 (après-midi)
- **Jason et Lucia ne traînent plus dans le monde** : à la fin du chargement, le jeu remettait les deux héros de l'histoire comme personnages. Le mod sait maintenant agir depuis l'intérieur des scripts du jeu (comme le font les outils de la communauté, par exemple ViceHook) : il prend la main sur ces deux personnages puis les retire, sans toucher aux joueurs. Testé en jeu, sans plantage.
- Ça ouvre la porte au reste : retirer proprement ce que les scripts du jeu gardent, et utiliser des fonctions du jeu qui ne marchaient pas avant.

## 16/12/2026 (midi)
- **`entites` donne le vrai nom de chaque chose** : les modèles du jeu sont repérés par un code sur 64 bits ; on a refait la même formule que le jeu et un dictionnaire d'un million de noms. Autour du joueur, 1 348 modèles sur 1 351 sont nommés, avec leur position, rangés par catégorie (personnages, véhicules, objets, et les objets comptés par modèle). Testé en jeu.
- **Toute la carte inventoriée** : 1,67 million d'objets placés sur la carte, lus dans les fichiers du jeu et rangés par catégorie avec leur position : 289 distributeurs de billets, 386 pompes à essence, 382 cabines téléphoniques, 112 caisses, 961 distributeurs de boissons, 18 000 portes et portails, 2 700 intérieurs. De quoi placer les banques, stations et magasins du RP aux bons endroits.
- **Les événements et scripts du jeu identifiés** : 279 événements nommés (mort, dégâts, tir, porte ouverte, vitre cassée, klaxon…) et 250 scripts du jeu qui n'avaient pas de nom. Le mod les reconnaît maintenant, pour pouvoir les bloquer comme les autres.

## 16/12/2026 (fin de matinée)
- **F8 comme sur FiveM, dès le lancement** : tout ce que le moteur charge défile dans la console (fichiers du jeu, shaders avec leur hash, mémoire vidéo, réglages), avec les étapes de l'écran de chargement et chaque script du jeu qui démarre. Testé en jeu.
- **Commande F8 `entites`** : la liste de tout ce qui est autour de toi à 200 m (personnages, véhicules, objets), avec le modèle, la distance et si un script du jeu le tient. Les plus proches dans F8, tout dans un fichier. Testé en jeu.
- **Image plus propre** : le launcher ne met plus la génération d'images (elle ajoutait du retard) et met les textures en qualité complète à partir de 8 Go de mémoire vidéo. Testé en jeu.
- **Les aides d'interaction reviennent** (Triangle / F : ouvrir, fermer…) : les cacher empêchait de savoir ce qu'on pouvait faire.

## 16/12/2026 (matin)
- **Le jeu ne reste plus bloqué au chargement** : il restait sur les images de Jason et Lucia, parce que le serveur bloquait deux scripts dont le jeu a besoin pour finir de charger (la maison de départ et le script qui ferme l'écran de chargement). Le second tourne maintenant une seule fois, juste pour finir le chargement, puis il est refusé : plus d'écran noir de l'intro, et les touches marchent dès l'arrivée. Testé en jeu. Il reste le titre « Vice City » pendant 3 s, qui sera caché par notre écran de chargement.
- **Plus de plantage dans le monde vide** : le mod ne force plus la reprise des voitures et passants du jeu (ça faisait planter). Testé en jeu.
- **Shaders bien plus rapides** au lancement avec notre version de Vodka : environ 1 min au lieu de 30 la première fois.

## 16/12/2026 (soir)
- **Noclip comme dans notre base FiveM** : N pour l'activer (réservé à l'équipe), la souris donne la direction, W/A/S/D pour avancer et aller de côté, E ou Espace pour monter, Q ou Ctrl pour descendre, Maj pour aller vite. Le personnage devient transparent et ne prend pas de dégâts ; en coupant, il est reposé au sol. Testé en jeu.
- **Encore moins du jeu de base** : plus de gardes ni de personnages dans les bâtiments (banques…), plus d'armes ni d'objets à ramasser, plus de caméra cinématique quand on ne bouge plus. Testé en jeu. La roue de personnages et le téléphone du jeu sont aussi coupés (à vérifier en jeu).
- **Échap n'ouvre plus le menu pause de GTA** (collections, exploration, progression). Pour quitter : F10. Notre propre menu Échap viendra avec l'interface.
- **Préréglages « SHADDER » dans le launcher** : quatre boutons (Fluide, FPS max, Élevé, Ultra) qui reprennent les réglages du launcher SHADDER : génération d'images 2x, DLSS Qualité, Reflex Boost, textures et effets allégés. Le jeu démarre aussi en priorité « au-dessus de la normale ».
- **Launcher** : un bouton pour revenir à la version d'avant de Vodka, et une option pour garder la version installée.

## 16/12/2026
- **Un monde vide, comme sur FiveM** : plus de passants, plus de circulation, plus de voitures garées, plus de trains ni de bateaux. Le jeu ne les crée presque plus, et ce qui apparaît quand même est retiré tout de suite. Tes voitures, celles des autres joueurs, celles du menu F4 et tout ce que créent les ressources restent. Pour remettre du monde : `setr rrp_population 0.5` dans server.cfg. Testé en jeu.
- **Plus rien du mode histoire** : en plus des missions, les boutiques, garages, immobilier, activités (salle de sport, golf, billard…) et les événements de la rue ne démarrent plus.
- **L'argent de l'histoire retiré** : tu arrives avec 0 $ (la carte affichait 412 $). L'argent du RP est celui des ressources (`/argent`). Testé en jeu, sans plantage.
- **Les accès admin comme sur FiveM** : dans server.cfg, `add_principal identifier.license:… group.admin` donne le menu F4 à quelqu'un, et `add_ace group.moderator trainer.teleport.* allow` (ou `deny`) règle ses droits. Testé en jeu.
- **Nouvelle console F8, comme celle de FiveM** : elle est faite avec Dear ImGui, la même bibliothèque que les outils de développeur de FiveM. Elle a une barre de menus en haut (Overlays, Outils, Jeu, Quitter) qu'on ouvre à la souris, avec un curseur. Le journal est transparent et garde les couleurs `^1`, `^2`… La ligne de commande a l'historique (Haut/Bas) et Tab pour compléter. Le bouton « Ouvrir le journal » ouvre le fichier du journal. Testé en jeu.
- **Resource Monitor comme sur FiveM** : un tableau triable avec, pour chaque ressource, le temps CPU, le % de l'image, la mémoire, et la ligne [Total CPU] en rouge. Il se met à jour en direct.
- **Fenêtre Réseau** (Outils › Réseau) : le ping, ce que tu reçois et envoies (Ko/s et paquets/s) et trois courbes en direct.
- **Fenêtre Entités** (Outils › Entités) : les joueurs et véhicules que tu vois sur le réseau, avec leur modèle, leur position, leur distance et leur état.
- **Plus de lag en ouvrant F8** : la console n'est redessinée que quand quelque chose change, et seulement là où elle s'affiche. Le jeu ne reçoit plus le clavier ni la souris pendant que tu tapes.
- **Nouveau chat, comme celui de FiveM** : T pour écrire, une boîte arrondie, les accents marchent. Quand tu tapes `/`, les commandes que tu as le droit d'utiliser s'affichent, avec leurs paramètres (par exemple `/donner [ID] [montant]`) et une aide. Les messages s'effacent doucement après 7 s. Les ressources ajoutent leurs propres aides avec `chat:addSuggestion`, comme sur FiveM. Testé en jeu.

## 16/12/2026 (nuit)
- **Le launcher te dit quand le jeu plante** : une fenêtre avec la cause en clair et un bouton « Copier le rapport » à coller sur Discord pour l'équipe. Rien ne s'affiche quand tu quittes normalement.
- **Inventaire** (nouvelle ressource de base `rrp-inventaire`) : des objets avec un poids, un poids maximum par joueur, gardés par sa licence. `/inventaire`, `/donnerobjet ID OBJET`, `/utiliser OBJET` (les autres scripts décident de l'effet). La liste des objets se complète dans un fichier. Testé en jeu.
- **Argent et métiers** (nouvelle ressource de base `rrp-joueurs`) : chaque joueur a du liquide, un compte en banque et un métier, gardés par sa licence. `/argent` pour voir, `/donner ID MONTANT` pour donner à quelqu'un ; l'équipe peut en donner, en retirer et changer le métier. Les autres scripts s'en servent (salaires, magasins…). Testé en jeu.
- **Dossiers des joueurs** : dans la console du serveur, `warn NOM raison` (le joueur le voit), `note NOM texte` (pour l'équipe) et `info NOM` (pseudos utilisés, visites, temps de jeu, avertissements). Gardé par licence : changer de pseudo n'efface rien. L'équipe est prévenue quand un joueur averti revient.
- **Manuel des scripts** : un premier guide pour écrire des ressources Lua (fonctions serveur et joueur, accueil des joueurs, données gardées, réglages, sacs d'état, rôles), livré avec le serveur.
- **Réglages changés en direct** : `setr NOM VALEUR` dans la console du serveur (ou `SetConvarReplicated` en Lua) change un réglage chez tous les joueurs tout de suite, sans relancer. Testé en jeu.
- **Plus aucune sauvegarde automatique en RP** : le jeu essayait encore d'enregistrer une autosave 40 s après l'arrivée en ville (dans le dossier RP, jamais dans ta sauvegarde Solo) ; c'est maintenant refusé. Le launcher reconnaît aussi l'autosave d'un jeu en français. Testé en jeu.
- **Le serveur refuse les positions impossibles** : un joueur qui enverrait une position infinie, hors carte ou une vitesse folle n'est plus relayé aux autres (ça pouvait faire planter leur jeu). Testé en jeu, rien de normal n'est refusé.
- **Menu admin F4 réservé à l'équipe** : le serveur dit à chaque joueur ce qu'il a le droit de faire. Un joueur normal ne peut plus ouvrir le menu F4 (mode dieu, véhicules, téléport…) ; l'hôte, les admins et les modérateurs oui, selon leur rôle (par pseudo ou par licence). Celui qui héberge depuis le launcher devient hôte de son serveur tout seul. Testé en jeu.
- **State bags écrits par le joueur** : un script côté joueur peut maintenant mettre ses propres infos dans son sac (`LocalPlayer.state:set(clé, valeur, true)`, comme FiveM), par exemple « micro allumé ». Une valeur posée par le serveur (comme le métier) ne peut pas être changée par le joueur : la triche est refusée et corrigée tout de suite. Testé en jeu.
- **Moins de réseau** : le serveur envoie les joueurs lointains (à plus de 500 m) 2 fois par seconde au lieu de 20. Ceux qui sont près de toi restent fluides. Avec beaucoup de joueurs sur la carte, chacun reçoit beaucoup moins de données. Testé en jeu.
- **Sauvegarde pour les ressources** : les scripts Lua du serveur peuvent garder des données (argent, visites, réglages…) qui restent après un redémarrage, comme les KVP de FiveM (`SetResourceKvp`, `GetResourceKvpInt`…). Chaque ressource a ses propres données, dans un fichier texte lisible à côté de `server.cfg`. La ressource d'exemple compte les visites de chaque joueur. Testé avec le serveur relancé.
- **Licence du joueur** : chaque PC a maintenant sa propre clé, créée au premier lancement et chiffrée par Windows. Le serveur en tire une « licence » que personne ne peut voler. Les bans, la liste d'invités et les rôles (admin, modo) marchent par licence : changer de pseudo ne suffit plus pour revenir après un ban. Les scripts Lua la lisent avec `GetPlayerIdentifiers`, comme sur FiveM. Testé en jeu.
- Serveur : des mondes séparés (comme les « routing buckets » de FiveM). Un script peut mettre un joueur dans un autre monde (instance, intérieur privé) : il ne voit plus les autres joueurs et eux ne le voient plus, jusqu'à son retour. Le chat reste commun.
- Serveur : l'accueil des joueurs. Un script peut faire patienter un joueur avec un message, puis le laisser entrer ou le refuser avec une raison (`playerConnecting`, comme FiveM). Sans réponse en 60 s, le joueur est refusé.
- Scripts : des valeurs par joueur (`Player(id).state`, `LocalPlayer.state`), par exemple un métier, que tout le monde voit, effacées quand le joueur part. Les messages internes ne peuvent plus être imités par un script.
- Scripts : `GlobalState`, des valeurs que le serveur partage avec tous les joueurs (même ceux qui arrivent après), et `AddStateBagChangeHandler` pour réagir quand elles changent, comme FiveM.
- Scripts : 31 fonctions du jeu de plus pour les scripts (heure, météo, circulation, caméra, tâches, transparence…), 89 en tout.
- Launcher : le serveur local passe par le superviseur. S’il plante, il redémarre tout seul et la console du launcher le dit.
- Quand le serveur redémarre, le jeu l’écrit (« Le serveur redémarre : tu reviens tout seul… ») au lieu de « connexion perdue ».
- Serveur : redémarrages programmés (`rrp_restart_times "06:00, 18:00"`). Les joueurs sont prévenus 15, 5 et 1 minute avant, puis reviennent tout seuls sur le serveur.
- Serveur : un superviseur (comme txAdmin) relance le serveur tout seul s’il plante, avec une limite pour ne pas boucler. Sa fenêtre sert aussi de console du serveur.
- Console F8 : `reconnect` (ou `connect`) te ramène sur le serveur après un `disconnect`, sans relancer le jeu.
- Console F8 : `set` et `seta` pour tes propres variables (`seta` les garde sur ton PC). Les variables imposées par le serveur ne peuvent pas être changées.
- server.cfg : `exec autre.cfg` pour ranger la config dans plusieurs fichiers (par exemple les rôles à part), comme FiveM.
- Serveur : la liste des joueurs connectés et le nombre de places sont lisibles en public (`players.json`, `dynamic.json`), sans jamais d’adresse IP. Les téléchargements de ressources peuvent reprendre là où ils ont été coupés.
- Pour apprendre à faire des scripts : une ressource d’exemple commentée (`rrp-exemple` : commandes, chat, événements, variables). Elle est livrée avec le serveur local, à lancer quand tu veux.
- Scripts : `setr` dans server.cfg envoie une variable aux joueurs, que les scripts client lisent avec `GetConvar` (comme FiveM).
- Console F8 : `bind F5 resmon` lie une touche à une commande (gardé sur ton PC), `unbind F5` la retire, `bind` les liste.
- Console F8 : `cl_drawfps` affiche tes images par seconde en haut à gauche (`cl_drawfps 0` pour le cacher).
- Console F8 : `disconnect` quitte le serveur proprement, `quit` ferme le jeu (en prévenant le serveur, qui libère ta place tout de suite).

## 15/12/2026 (après-midi)
- Le jeu te prévient quand la connexion au serveur est perdue, puis quand tu es reconnecté. Les longs messages du chat passent à la ligne au lieu de traverser l’écran.
- Si le serveur redémarre ou plante, ton jeu se reconnecte tout seul dès qu’il revient (pendant 10 minutes). Pas après une exclusion ou un ban.
- Commandes réservées aux admins : les rôles du server.cfg marchent maintenant pour les scripts (`IsPlayerAceAllowed`, droit `command.<nom>`). Nouvelle commande `/annonce` pour le staff.
- Chat : ton message s’affiche quand le serveur l’a accepté. Un message bloqué par un script n’apparaît donc plus chez toi non plus.
- Chat côté serveur en Lua, comme FiveM : les scripts voient chaque message (`chatMessage`, qu’ils peuvent bloquer), les commandes `/` des ressources marchent dans le chat, et `SendChatMessage` écrit au nom du serveur. Nouvelle ressource `rrp-chat` : `/me` et une liste de mots interdits dans server.cfg.
- Chat en jeu : T pour écrire, Entrée pour envoyer, Échap pour annuler. Les messages s’affichent 10 s en haut à gauche avec le nom de chacun. La console et le chat suivent maintenant le vrai clavier (AZERTY, Maj, chiffres, ponctuation).
- Nouvelle ressource `rrp-spawn` : après une mort, le serveur renvoie le joueur sur un de ses points de réapparition (`rrp_spawns` dans server.cfg), même loin sur la carte. Les serveurs locaux la reçoivent tout seuls.
- Console F8 en jeu, comme FiveM : les messages et erreurs des scripts, les commandes des ressources, `help`, `clear`, `resmon`, et Haut pour reprendre la dernière commande. Le personnage ne bouge plus pendant qu’on tape.
- `rrp-events` dit maintenant qui a tué qui (« X a été tué par Y ») quand un joueur meurt juste après avoir été touché par un autre. Les scripts reçoivent `rrp:playerKilled`.
- Menu admin F4 vérifié en jeu. Le point d'apparition sur une terrasse ne fait plus arriver sous la maison.
- Le point d'apparition du serveur marche vraiment : le jeu ramenait le joueur ailleurs après son chargement, le mod le remet au bon endroit avant d'annoncer l'arrivée aux scripts. Et `vector3` est disponible en Lua (calculs de positions et distances).
- Scripts du jeu : `SetEntityCoords` (téléporter son personnage) et `ClearPedTasksImmediately`. Le jeu annulait parfois un téléport juste après un chargement : le mod le remet maintenant en place.
- Scripts serveur : nouvelles fonctions `DropPlayer` (exclure un joueur), `GetNumPlayerIndices` et `GetPlayerFromIndex`.
- Nouvelle ressource de base `rrp-events` : le serveur et les autres scripts savent quand un joueur meurt, revient à la vie, monte dans un véhicule ou en descend. Le launcher l'ajoute tout seul à ton serveur local.
- Les scripts Lua peuvent utiliser le jeu : position, santé, véhicule, heure, météo, commandes, caméra… 58 fonctions pour commencer, avec les mêmes noms que sur FiveM (`PlayerPedId`, `GetEntityCoords`…). Chaque appel est vérifié avant d'aller au jeu, pour qu'une erreur dans un script ne le fasse pas planter.
- Les scripts Lua du jeu et du serveur se parlent : un script peut envoyer un événement au serveur, qui lui répond. Par exemple, à ton arrivée, le serveur te souhaite la bienvenue. Chaque joueur est limité à 30 événements par seconde.
- Les scripts Lua des ressources tournent aussi dans le jeu. Le launcher télécharge les ressources du serveur avant de lancer la partie, seulement ce qui a changé, et vérifie chaque fichier.
- Les ressources peuvent ajouter leurs propres commandes à la console du serveur.
- Le serveur exécute maintenant les scripts Lua des ressources, comme sur FiveM. Chaque ressource tourne à part : une erreur dans l'une ne casse pas les autres. Nouvelle commande `resmon` pour voir ce que coûte chaque ressource.
- En RP, seule l'histoire est bloquée maintenant : missions, repaires de gangs, braquages et contacts. Les activités (salle de sport, golf, billard…), les boutiques, les garages et les petits événements de la rue restent actifs.
- Corrigé : une longue liste de scripts bloqués n'arrivait jamais aux joueurs, et elle pouvait même bloquer les messages suivants du serveur (chat, météo).
- Étude complète du jeu (« Phase 0 ») : une base de connaissances d'environ 40 fiches sur le moteur, les natives, les scripts, les entités, les sauvegardes et notre propre code. Chaque info est marquée vérifiée, probable ou inconnue. Plus de code à l'aveugle.
- Architecture choisie : Rust pour le cœur (mod, Lua, réseau, serveur, launcher) et C++ pour l'interface web et l'overlay.
- Fini l'intro de l'histoire qui revenait en boucle : les scripts interdits sont maintenant bloqués au moment où le jeu veut les lancer, au lieu d'être arrêtés toutes les 2 secondes.
- Corrigé : l'écran des mentions légales qui revenait parfois en RP avec une « Erreur de chargement ». Le launcher reprend maintenant le profil Solo complet et intact.

## 15/12/2026 (soir)
- Nouvelle feuille de route en 16 étapes, dans l'ordre logique, après une étude complète de FiveM (son code source, sa doc, ses ressources de base, ses natives et txAdmin). On en prend les idées, le code est écrit par nous.
- Priorités : un lancement propre, puis la base Lua (tout sera en ressources Lua, comme sur FiveM), puis le chargement comme FiveM avec notre écran de chargement, puis la console F8.
- Le menu admin passe sur F4, avec notre nom.
- Le launcher affiche les joueurs connectés sur les places du serveur, et JOUER prépare puis lance le jeu.

## 15/12/2026
- Image bien plus nette : le launcher passe en DLSS Ultra qualité avec le ray tracing. Fini l'image pixelisée du mode « équilibré ».
- Plus fluide : génération d'images coupée par défaut (elle donnait un effet « cloud gaming »), pipelines complètes.
- Chargement du monde plus rapide : textures adaptatives et 4 fils de lecture au lieu de 2. Mesuré : 21 i/s minimum au lieu de 16, et un tiers de saccades en moins.
- Fini l'écran « Sauvegarde automatique impossible » en RP.
- Moins de PNJ et de voitures dans le monde.
- Nouvelle feuille de route, refaite de A à Z.
