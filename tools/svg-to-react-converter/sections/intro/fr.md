## Convertir du code SVG en composant React

Collez du code SVG provenant d’un outil de design ou ouvrez un fichier `.svg`. Essayez l’exemple pour voir comment un dégradé et un tracé avec contour sont transcrits en React. Le convertisseur conserve le `viewBox`, les formes et les définitions du SVG, comme les dégradés, les masques et les tracés de découpe. Il adopte les noms d’attributs de React, tels que `className`, `strokeWidth` et `fillRule`, et transforme les déclarations CSS en ligne en objet `style`.

## Choisir JSX ou TSX et utiliser le composant

Donnez un nom au composant, par exemple `ArrowIcon`. Choisissez JSX pour JavaScript ou TSX pour TypeScript avec des props SVG typées. Copiez le code ou téléchargez-le sous forme de fichier `.jsx` ou `.tsx`. Le composant est exporté par défaut. Importez-le dans votre projet React et passez des props comme `className`, `width`, `height` ou `aria-label` à son élément SVG racine. Le code utilise la transformation JSX moderne.

## Vérifier les styles et les références du SVG

La conversion se fait dans votre navigateur. L’aperçu affiche le SVG sous forme d’image et peut omettre des polices ou des images externes. Les scripts, les gestionnaires d’événements en ligne, les métadonnées de l’éditeur et le HTML intégré dans `foreignObject` sont retirés du composant. Les identifiants locaux et les sélecteurs CSS sont conservés tels quels. Utilisez des noms uniques si plusieurs SVG d’une page partagent des identifiants ou des sélecteurs, ou si vous affichez plusieurs instances d’un composant qui contient des identifiants.
