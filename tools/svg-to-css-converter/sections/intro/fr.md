## Utiliser un SVG comme arrière-plan CSS

Collez un élément `<svg>`, choisissez `background-image` et copiez la déclaration dans une règle CSS. Le convertisseur ajoute l’espace de noms SVG si la racine n’en possède pas. L’aperçu montre l’image source avant l’application des dimensions ou du masque par votre page.

Essayez l’icône fournie sur un bouton. Définissez `background-repeat: no-repeat;`, `background-position: center;` et `background-size: 24px 24px;` pour afficher une seule icône centrée. Conservez le `viewBox` du SVG pour qu’il soit redimensionné comme prévu.

## Pourquoi l’URL de données contient-elle %23 ?

Une URL de données intègre l’image dans la feuille de style. La partie après `data:image/svg+xml,` est du UTF-8 encodé en pourcentage. Un `#` littéral commence un fragment d’URL : une couleur comme `#2563eb` devient donc `%232563eb`. Les guillemets et les sauts de ligne sont aussi encodés. Choisissez **URL de données** si vous avez seulement besoin de l’URL, sans propriété CSS ni `url()`.

## Changer la couleur de l’icône avec un masque

Un SVG chargé comme arrière-plan est une image distincte qui n’hérite pas de la couleur du texte environnant. Pour une icône monochrome, copiez `mask-image` sur un élément doté d’une largeur et d’une hauteur. Ajoutez `background-color: currentColor;`, `mask-size: contain;` et `mask-repeat: no-repeat;`. Les zones opaques révèlent la couleur de l’élément et les zones transparentes la masquent.

Les petites icônes autonomes fonctionnent mieux. Les polices externes et les images liées peuvent être indisponibles en mode image. L’encodage ne supprime pas les scripts et ne rend pas sûre l’insertion d’un SVG non fiable dans du HTML. Utilisez l’[optimiseur SVG](/fr/tools/svg-optimizer/) pour réduire la taille de la source ou le [convertisseur de fichier en URI de données](/fr/tools/file-to-data-uri-converter/) pour obtenir une URL de fichier Base64.
