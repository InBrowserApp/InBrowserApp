## Dessiner l’arbre de dépendances d’une phrase

Partez de l’exemple ou saisissez une phrase en séparant ses unités, y compris les signes de ponctuation, par des espaces. Cliquez sur **Utiliser les unités** pour commencer l’annotation. Chaque ligne correspond à une unité (token). Une flèche va du gouverneur vers son dépendant et porte le nom de leur relation. L’arbre se met à jour à mesure que vous modifiez les lignes.

## Choisir un gouverneur et une relation de dépendance

Dans `She reads books .`, la racine est `reads`. Choisissez `reads` comme gouverneur de `She` et saisissez `nsubj` pour indiquer la relation de sujet. Choisissez `reads` comme gouverneur de `books` et saisissez `obj` pour la relation d’objet. Utilisez `punct` pour les signes de ponctuation. Dans un arbre de base complet, il y a une seule racine et toutes les autres unités y mènent en remontant la chaîne de leurs gouverneurs.

## Réutiliser un arbre de dépendances en CoNLL-U ou en SVG

Choisissez **Importer du CoNLL-U** pour coller une phrase annotée. L’éditeur met à jour les colonnes `HEAD` et `DEPREL` des lignes correspondant aux mots. Le fichier téléchargé conserve les autres champs et les commentaires. Choisissez **Télécharger le CoNLL-U** pour réutiliser l’annotation complète ou **Télécharger le SVG** pour ajouter le diagramme à une fiche, une diapositive ou un document. Le [guide du format du projet Universal Dependencies](https://universaldependencies.org/format.html) détaille le rôle de chacune des dix colonnes.
