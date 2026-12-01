## Regrouper des icônes SVG dans un seul sprite

Choisissez au moins deux fichiers SVG ou essayez l’exemple. Le générateur place chaque icône dans un élément `<symbol>` et lui attribue un identifiant unique à partir du nom de son fichier. Il conserve le viewBox et les proportions de chaque icône et réécrit les références internes pour que les dégradés, les masques et les tracés de découpe restent propres à chaque icône. Vérifiez les aperçus et retirez les icônes que vous ne souhaitez pas inclure.

## Télécharger le sprite et réutiliser les icônes en HTML

Téléchargez `sprite.svg` et placez-le sur le même site que votre code HTML. Le bouton de copie situé à côté d’une icône fournit un élément `<svg>` avec une référence `<use>` telle que `sprite.svg#home`. Adaptez le chemin du fichier, la largeur et la hauteur à votre page. Le code copié présente l’icône comme décorative. Si l’icône a un sens à elle seule, donnez un libellé au SVG externe et retirez `aria-hidden`.

## Préparer les SVG pour un jeu d’icônes réutilisables

Utilisez des icônes SVG autonomes avec un `viewBox` ou des dimensions explicites. Les règles CSS statiques peuvent être appliquées directement aux éléments qu’elles ciblent. Pour les styles qui dépendent d’une requête média ou d’une interaction, utilisez des attributs SVG statiques ou des styles en ligne avant d’ajouter l’icône. Les scripts, les métadonnées de l’éditeur et le HTML intégré sont écartés. Les fichiers sont traités dans votre navigateur.
