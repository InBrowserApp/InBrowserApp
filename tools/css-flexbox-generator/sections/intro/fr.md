## Centrer des éléments avec CSS Flexbox

Choisissez l’exemple centré et copiez le CSS. Appliquez la classe `.container` à l’élément parent ou remplacez le sélecteur par le vôtre. Ses enfants directs deviennent des éléments flex. Pour centrer verticalement un formulaire de connexion, donnez au parent une hauteur supplémentaire, par exemple `min-height: 100dvh` pour un écran entier.

Avec `flex-direction: row` en écriture horizontale, `justify-content` répartit l’espace horizontalement et `align-items` positionne les éléments verticalement. Passez à `column` et les axes s’inversent. Le début d’une ligne suit le sens du texte du document. Inverser une ligne modifie l’ordre visuel, mais la navigation au clavier conserve l’ordre du document.

## Espacer une barre d’outils ou répartir des étiquettes

Pour une barre d’outils à deux groupes, `space-between` les pousse aux extrémités opposées lorsque l’espace le permet. Un `gap` de 12px conserve au moins 12 pixels entre les éléments voisins. Il n’ajoute aucune marge intérieure autour du conteneur. Si les enfants s’étendent pour remplir tout l’espace, modifier `justify-content` peut n’avoir aucun effet visible.

Essayez l’exemple avec retour à la ligne et modifiez le nombre d’éléments. Avec `flex-wrap: wrap`, les éléments passent à une nouvelle ligne lorsqu’ils ne tiennent plus. Utilisez `align-content` pour positionner les lignes comme un groupe lorsqu’il reste de l’espace sur l’axe transversal. Cette propriété n’a aucun effet avec `nowrap`.

Chaque ligne flex répartit l’espace indépendamment. Si des cartes doivent s’aligner en colonnes sur plusieurs rangées, essayez le [générateur CSS Grid](/fr/tools/css-grid-generator/).
