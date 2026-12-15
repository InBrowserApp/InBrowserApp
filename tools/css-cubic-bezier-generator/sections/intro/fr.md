## Comment créer une courbe de progression CSS

Choisissez un préréglage ou déplacez les deux points de contrôle. Vous pouvez aussi saisir directement leurs coordonnées. Sélectionnez **Lire** pour comparer votre courbe à un mouvement linéaire sur la même durée. Copiez la valeur dans une transition CSS ou utilisez-la comme valeur de `animation-timing-function`.

Par exemple, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` fait commencer une modification de `transform` lentement, puis accélérer et ralentir. Cette courbe équivaut à `ease-in-out`. Modifiez `300ms` pour ajuster la durée sans changer la courbe.

## Comment lire le graphique

L’axe horizontal montre le temps écoulé en fraction de la durée. L’axe vertical montre la progression entre les valeurs initiale et finale. Une portion plus pentue indique une variation plus rapide. Le graphique décrit le rythme, pas la trajectoire de l’objet à l’écran.

Les extrémités restent à `(0, 0)` et `(1, 1)`. Les quatre nombres de `cubic-bezier(x1, y1, x2, y2)` décrivent les deux points de contrôle intermédiaires. CSS exige que les deux coordonnées X soient comprises entre 0 et 1. Y peut sortir de cet intervalle. Essayez `cubic-bezier(0.34, 1.56, 0.64, 1)` pour voir un objet dépasser sa destination puis y revenir. Les propriétés à plage limitée, comme l’opacité, peuvent masquer cet effet.

## Quel préréglage choisir ?

Essayez `ease-out` pour un élément qui entre rapidement dans la zone visible puis ralentit jusqu’à l’arrêt. Utilisez `ease-in` pour une sortie qui accélère. Choisissez `linear` pour une vitesse constante. Lors de l’animation d’une interface, respectez le réglage `prefers-reduced-motion` de l’utilisateur. Pour un effet au survol d’une carte, utilisez le [générateur d’ombres CSS](/fr/tools/css-box-shadow-generator/) afin de créer les deux états de l’ombre.
