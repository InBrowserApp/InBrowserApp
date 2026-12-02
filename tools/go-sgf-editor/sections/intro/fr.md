## Ouvrir et rejouer une partie de go depuis un fichier SGF

Ouvrez un fichier `.sgf` ou collez une partie de go et sélectionnez **Charger le SGF**. Utilisez les boutons de navigation pour parcourir la partie. Si une position offre plusieurs suites, sélectionnez la variante à suivre. L’éditeur conserve les pierres placées pour définir les positions, les pierres de handicap, les passes et les commentaires du fichier.

## Noter les coups, les variantes et les commentaires

Choisissez un goban de 9×9, 13×13 ou 19×19 pour une nouvelle partie. Sélectionnez une intersection pour poser une pierre de la couleur qui doit jouer ou choisissez **Passer** pour céder le tour. Vous pouvez revenir à une position précédente et jouer un autre coup pour créer une variante. Utilisez **Commentaire sur la position** pour expliquer un coup ou ajouter une note à une leçon. Sélectionnez **Télécharger le SGF** pour enregistrer tout l’arbre des variantes. Vous pouvez aussi copier le SGF dans une visionneuse de parties de go ou un outil d’analyse.

## Qu’est-ce que le SGF (Smart Game Format) ?

Le SGF est un format texte qui sert à enregistrer des parties de jeux de plateau. Une partie de go regroupe dans un arbre les coups, les positions construites, les commentaires et les variantes. Dans cet exemple sur un goban de 9×9, Noir joue au centre et Blanc a deux suites possibles.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

L’éditeur traite les fichiers dans votre navigateur. Il prend en charge une partie de go à la fois sur un goban carré de 25×25 au maximum.
