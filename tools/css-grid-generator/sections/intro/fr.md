## Créer une mise en page avec CSS Grid

Partez d’un modèle de page, d’une grille de cartes ou d’une grille vide. Choisissez le nombre de colonnes et de rangées, puis réglez l’espacement entre elles. Dans **Tailles des pistes**, donnez à chaque piste sa propre largeur ou hauteur. Par exemple, une barre latérale de `12rem` à côté d’une colonne de contenu de `1fr` laisse l’espace restant au contenu.

## Placer les éléments dans des zones nommées

Sélectionnez une cellule vide, puis le coin opposé du rectangle. Sélectionnez deux fois la même cellule pour créer une zone d’une seule cellule. Sélectionnez une zone existante pour la renommer ou la supprimer. Le CSS généré utilise `grid-template-areas` sur le conteneur et `grid-area` sur chaque élément. Chaque nom doit occuper un rectangle. Réservez donc des cellules libres à chaque nouvelle zone.

## Copier le CSS et le HTML dans votre projet

Copiez le CSS dans votre feuille de style et le HTML dans votre page ou composant. Les noms de classe générés associent les éléments à leurs zones. Remplacez le texte d’exemple par votre contenu. Utilisez des unités comme `fr`, `rem` et `%`, ou une taille de piste comme `minmax(8rem, 1fr)`, pour que la mise en page s’adapte au conteneur.

## Comprendre les pistes et les espacements

Une piste est l’espace occupé par une rangée ou une colonne. Une piste en `fr` reçoit une part de l’espace restant, tandis que `auto` peut adapter la taille d’une piste à son contenu. Les espacements séparent les pistes voisines. Pour ajouter de l’espace autour de toute la grille, définissez une marge intérieure sur le conteneur.
