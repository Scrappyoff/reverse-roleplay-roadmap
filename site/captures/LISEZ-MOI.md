# Captures en jeu

Les images de ce dossier s'affichent dans la galerie « En images » du site.

## Ajouter une capture à la galerie

1. Mets l'image ici (JPG ou PNG, idéalement en 1920×1080).
2. Ajoute une ligne dans `captures.json` :

   ```json
   { "src": "captures/mon-image.jpg", "titre": "Ce qu'on voit", "legende": "Filmé en jeu" }
   ```

   La première de la liste s'affiche en grand. Si le sujet est sur un bord (un menu à gauche par exemple), ajoute `"cadrage": "left"`.

## Mettre une capture sur une nouveauté

Dans `CHANGELOG.md`, juste sous la nouveauté :

```
![Légende](site/captures/mon-image.jpg)
```

## À vérifier avant

Pas d'adresse IP, pas de console F8 ouverte, pas de fenêtre du PC : seulement le jeu.
