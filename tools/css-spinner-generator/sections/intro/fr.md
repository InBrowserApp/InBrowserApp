## Créer un indicateur de chargement pour une page web

Choisissez un anneau rotatif, des points pulsés ou des barres animées. Réglez la largeur en pixels et la durée d’un cycle en millisecondes. Une durée plus courte accélère l’animation. Essayez **24 px et 900 ms** pour un indicateur compact à côté de « Enregistrement des modifications… ».

Utilisez le fond sombre pour vérifier la couleur sur une autre surface. Le fond de l’aperçu et la commande de pause restent dans le générateur. Seule la couleur de l’indicateur est incluse dans le CSS. Le texte hérite de la couleur de votre page. [Vérifiez son contraste](/fr/tools/color-contrast-checker/) avec le fond réel.

## Où placer le HTML et le CSS

Collez le CSS dans votre feuille de style et insérez le HTML à l’endroit où l’état doit apparaître. L’animation utilise des images clés CSS et ne nécessite ni bibliothèque JavaScript ni fichier image. Votre application détermine quand afficher l’état et quand le supprimer ou le remplacer par un résultat.

L’anneau effectue un tour par cycle. Les points et les barres utilisent trois éléments avec des délais décalés. Pour utiliser plusieurs modèles sur une page, donnez des noms distincts à chaque ensemble de classes et d’images clés, puis mettez leurs références à jour. Utilisez le [générateur d’animations CSS](/fr/tools/css-animation-generator/) pour créer une transition entre deux états.

## Garder le message utile sans mouvement

Le HTML généré utilise `role="status"` pour une zone de statut annoncée sans interrompre la lecture en cours et `aria-hidden="true"` pour la forme décorative. Pour des annonces fiables, placez d’abord une région d’état vide sur la page, puis mettez son contenu à jour au début du traitement. Évitez de répéter le message à chaque cycle.

L’animation ne s’exécute que si `prefers-reduced-motion: no-preference` correspond. Si les mouvements sont réduits, la forme reste immobile et le message visible. Utilisez un indicateur lorsque le travail restant est inconnu. Si vous connaissez le pourcentage accompli, un élément `<progress>` avec une étiquette peut donner une information plus utile.
