## Créer une échelle typographique pour un site

Partez de la taille du texte courant. Essayez un ratio de 1,125 pour un écart discret entre libellés et paragraphes, ou de 1,25 pour mieux distinguer les niveaux de titres. Choisissez le nombre de niveaux au-dessus et au-dessous de la base. Saisissez un vrai titre pour le comparer à chaque taille avec les polices disponibles dans votre navigateur.

## Comment le ratio détermine les tailles

À chaque niveau supérieur, multipliez la taille par le ratio. Pour descendre, divisez-la par ce ratio. La formule est `size = base × ratio^step`. Avec une base de 16 px et un ratio de 1,25, les deux niveaux suivants donnent 20 px et 25 px. Le niveau juste en dessous donne 12,8 px. Vérifiez la lisibilité des petites tailles au niveau de zoom prévu.

## Utiliser les variables CSS

La taille de police de l’élément racine html peut différer de celle du texte courant. Avec une racine de 16 px, 20 px valent `1.25rem`. Si la racine passe à 20 px, ces mêmes 20 px valent `1rem`. Comparez les valeurs avec le [Convertisseur px, rem et em](../px-rem-em-converter/).

Collez le bloc `:root` dans votre feuille de style. Utilisez `font-size: var(--step-0);` pour le texte courant et `font-size: var(--step-2);` pour un titre si ce niveau existe. Les niveaux négatifs portent des noms comme `--step--1`. Ces variables ne modifient pas la taille à la racine. Pour agrandir un titre avec la largeur de la fenêtre, utilisez le [Calculateur clamp() pour CSS](../css-clamp-calculator/) afin d’interpoler entre deux tailles.
