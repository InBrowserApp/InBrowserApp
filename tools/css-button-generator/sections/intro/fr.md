## Créer un bouton pour votre page

Choisissez un style de départ, puis modifiez le texte et les couleurs du bouton. Le sélecteur de couleur et les champs hexadécimaux à six chiffres contrôlent les mêmes couleurs. Ajustez la marge intérieure pour ajouter de l’espace à l’intérieur de la bordure. Par exemple, une marge intérieure de 12 px verticalement et de 24 px horizontalement laisse deux fois plus d’espace de chaque côté du texte qu’en haut et en bas.

Placez le pointeur sur l’aperçu ou passez à l’état de survol sur un écran tactile. Appuyez sur Tab pour donner le focus au bouton et voir son indicateur de focus. L’aperçu ne déclenche aucune action.

## Vérifier les deux couleurs d’arrière-plan

Les deux rapports comparent le texte aux arrière-plans par défaut et au survol. Chaque résultat utilise le seuil WCAG AA pour le texte normal, soit au moins 4,5 pour 1, même si vous augmentez la taille de police. Le blanc sur #2563eb est conforme, mais le blanc sur #93c5fd ne l’est pas.

Ces vérifications ne concernent que le libellé. Vérifiez aussi la bordure du bouton et l’indicateur de focus par rapport à l’arrière-plan de votre page. Utilisez le [vérificateur de contraste des couleurs](/fr/tools/color-contrast-checker/) pour comparer d’autres paires de couleurs.

## Utiliser le HTML et le CSS

Collez le HTML à l’emplacement voulu et ajoutez le CSS à votre feuille de style. Gardez le même nom de classe dans les deux. Le bouton hérite de la famille de polices de la page : les retours à la ligne peuvent donc varier.

Le HTML utilise `type="button"` pour éviter l’envoi d’un formulaire. Associez-le à votre action ou utilisez `type="submit"` pour envoyer un formulaire. Pour la navigation, utilisez un lien avec un `href` et la même classe. Conservez la règle `:focus-visible` pour que les personnes utilisant le clavier puissent voir où elles se trouvent.
