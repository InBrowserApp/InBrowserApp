## Comment générer une transformation CSS

Déplacez un curseur ou utilisez les flèches pour de petits changements. Choisissez un pivot dans la grille de neuf points, puis copiez les déclarations dans une règle CSS. L’aperçu dézoome si nécessaire pour garder visibles les boîtes d’origine et transformée. Ce zoom est distinct de l’échelle de votre CSS.

Par exemple, ces déclarations déplacent une carte de 24 pixels vers la droite et la font pivoter de 15 degrés autour de son coin supérieur gauche.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Pourquoi l’ordre des transformations compte-t-il ?

Le générateur écrit les fonctions dans un ordre fixe et omet celles qui n’ont aucun effet. Pour suivre un point de l’élément, commencez à droite par `scale()`, `skewY()`, `skewX()`, `rotate()`, puis `translate()`. Placer la translation en dernier dans ce calcul garde les déplacements horizontaux et verticaux alignés sur les axes de la page. Inverser rotation et translation peut modifier la position finale.

## Comment fonctionne l’origine de transformation ?

La valeur par défaut de `transform-origin` est `50% 50%` pour une boîte HTML. Le premier pourcentage se mesure depuis le bord gauche et le second depuis le haut. Choisissez un coin pour faire pivoter l’élément comme un panneau articulé. Modifier l’origine n’a aucun effet visible sur une translation seule.

Une transformation modifie le dessin de l’élément. Les éléments voisins utilisent toujours son espace d’origine dans la mise en page. Pour adoucir le passage entre deux états, essayez le [générateur de courbes de Bézier cubiques CSS](/fr/tools/css-cubic-bezier-generator/).
