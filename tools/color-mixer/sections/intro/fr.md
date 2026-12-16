## Comment mélanger deux couleurs ?

Choisissez deux couleurs ou collez leurs codes HEX. Les codes `#09F` et `0099FF` donnent le même bleu. Déplacez le curseur pour régler la part de la deuxième couleur ou sélectionnez un échantillon pour essayer une proportion prédéfinie. À 0 %, vous obtenez la première couleur et à 100 %, la deuxième.

Pour éclaircir le fond d’un bouton, mélangez une couleur de votre charte graphique avec du blanc. Pour l’assombrir, essayez le noir. Vérifiez le contraste avec le texte avant d’utiliser le résultat.

## Pourquoi la méthode de mélange change-t-elle le résultat ?

En **sRGB**, le mélange repose sur la moyenne pondérée des valeurs codées des canaux rouge, vert et bleu. À parts égales, `#FF0000` et `#0000FF` donnent `#800080` après arrondi. Cette méthode permet de trouver la valeur à mi-chemin entre deux codes RGB.

En **sRGB linéaire**, chaque canal est converti en intensité lumineuse avant le mélange, puis le résultat est réencodé. À parts égales, le noir et le blanc donnent `#BCBCBC` en sRGB linéaire et `#808080` en sRGB. L’écart se voit surtout lorsque les couleurs de départ sont très différentes.

## Quelle valeur copier ?

Les codes HEX et RGB décrivent la même couleur unie, arrondie à 8 bits par canal. Copiez l’expression CSS pour pouvoir modifier la méthode et les proportions par la suite. Par exemple, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` mélange trois parts de rouge et une part de bleu. CSS peut conserver les valeurs fractionnaires des canaux jusqu’au rendu.

Cet outil mélange des couleurs opaques à l’écran. Sur le papier, les mêmes proportions de peinture peuvent donner un résultat différent selon les pigments et l’éclairage.
