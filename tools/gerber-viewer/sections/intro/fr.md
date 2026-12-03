## Vérifier les fichiers de fabrication d’un PCB avant de commander

Ouvrez l’archive ZIP que vous comptez envoyer au fabricant ou sélectionnez ensemble les fichiers Gerber et Excellon. La visionneuse Gerber en ligne les superpose en respectant les coordonnées d’export. Laissez le contour du circuit visible et affichez ou masquez les couches de cuivre, de vernis épargne, de sérigraphie et de perçage pour vérifier leur alignement. Cliquez sur **Ajuster à la vue** pour voir le dessin entier, puis zoomez et faites glisser la vue pour examiner une pastille ou un trou de fixation.

## Interpréter les couches superposées

- **Contour du circuit.** Il indique la découpe extérieure prévue du PCB. Comparez sa largeur et sa hauteur à celles du dessin et vérifiez les découpes intérieures.
- **Cuivre et vernis épargne.** Ces couches montrent les motifs de cuivre et les ouvertures du vernis. Comparez-les sur une même face pour vérifier quelles pastilles sont exposées.
- **Sérigraphie.** Elle porte notamment les repères des composants et les symboles de polarité. Affichez-la avec le vernis épargne pour repérer d’éventuelles inscriptions sur des pastilles exposées.
- **Fichiers de perçage Excellon.** Ils indiquent l’emplacement des trous et des rainures. Assurez-vous que les vias coïncident avec leurs pastilles et que les trous de fixation sont bien placés. Activez la **Vue miroir** pour examiner l’autre face en conservant l’alignement des couches.

Essayez le circuit d’exemple pour observer la superposition du perçage, du cuivre et du contour avant d’ouvrir vos propres fichiers.

## Exporter les Gerber et les fichiers de perçage avec une origine commune

Utilisez le Gerber étendu (RS-274X ou X2) pour les couches graphiques et Excellon pour les données de perçage. Choisissez la même origine pour les deux exports dans votre éditeur de PCB. Si le perçage semble décalé ou à une autre échelle, vérifiez l’origine d’export, les unités et le format des coordonnées, puis rouvrez les fichiers corrigés. Les coordonnées décimales au format Excellon évitent les ambiguïtés lorsque l’en-tête du fichier de perçage ne précise pas un format à largeur fixe.

Cet aperçu permet d’examiner les couches exportées. Contrôlez les règles de conception dans votre éditeur de PCB et utilisez les vérifications du fabricant pour ses propres exigences de fabrication.

[Procédure de vérification avec Gerber Viewer de KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Documentation du format Gerber d’Ucamco](https://www.ucamco.com/en/gerber)
