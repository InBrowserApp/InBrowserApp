## Convertir des contours SVG en DXF

Ouvrez ou déposez un fichier vectoriel `.svg`, ou essayez l’exemple de la plaque de montage. Vérifiez l’aperçu et les dimensions des contours, choisissez les millimètres ou les pouces, puis cliquez sur **Télécharger le DXF**. Le DXF au format ASCII contient des polylignes modifiables dans un logiciel de CAO pour préparer des dessins destinés à la découpe laser ou à l’usinage sur une fraiseuse CNC.

## Comment l’échelle du SVG est-elle conservée ?

Le convertisseur utilise la taille de la page du SVG et son attribut `viewBox` pour positionner la géométrie. Les dimensions en pixels sont converties à raison de 96 pixels par pouce. Par exemple, un contour de 96 pixels de large est exporté avec une largeur de 25,4 mm ou 1 pouce. Changer d’unité modifie les valeurs des coordonnées et l’unité du DXF tout en conservant les dimensions physiques. Vérifiez les dimensions dans votre logiciel de CAO ou de découpe avant l’usinage.

## Quels éléments sont convertis ?

Les tracés, rectangles, cercles, ellipses, lignes et polygones deviennent des polylignes. Le convertisseur applique les attributs SVG `transform` des groupes et conserve les contours fermés. Les courbes sont approximées par de courts segments droits pour que le fichier puisse s’ouvrir dans des logiciels qui utilisent des polylignes. L’aperçu montre cette géométrie sans les couleurs, les remplissages ni l’épaisseur des traits du SVG.

Avant d’ouvrir le SVG, convertissez le texte et les symboles liés en tracés dans votre éditeur vectoriel. Les images matricielles, les contenus rognés ou masqués, les SVG imbriqués et les formes positionnées par CSS sont ignorés. Pour inclure la géométrie qui utilise du CSS, exportez-la sous forme de tracés depuis votre éditeur. Vérifiez le dessin exporté dans la [Visionneuse DXF](../dxf-viewer/) ou utilisez le [Convertisseur DXF en SVG](../dxf-to-svg-converter/) pour la conversion inverse.
