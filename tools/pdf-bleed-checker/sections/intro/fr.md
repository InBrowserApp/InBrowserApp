## Vérifier le fond perdu et le format fini du PDF avant impression

Ouvrez un PDF destiné à l’impression et définissez le fond perdu minimum selon les consignes de votre imprimeur. L’outil vérifie les quatre bords de chaque page et compare la largeur et la hauteur du format fini à celles de la première page dont les cadres sont mesurables. Activez **Afficher les pages à vérifier** pour repérer les formats différents, les cadres d’impression non définis ou les bords dont le fond perdu est insuffisant. Sélectionnez une page pour voir ses mesures et le schéma des cadres. Le PDF reste dans votre navigateur.

## Signification des cadres de page PDF

La **TrimBox** indique la coupe prévue et définit le format fini. La **BleedBox** délimite le bord extérieur de la zone de fond perdu. La **MediaBox** correspond à la page PDF entière et peut comprendre les traits de coupe et de l’espace au-delà du fond perdu. La **CropBox** définit la zone normalement affichée dans une visionneuse PDF. Si la TrimBox ou la BleedBox manque, le PDF utilise par défaut la CropBox ou, si celle-ci manque aussi, la MediaBox. L’outil signale ces valeurs par défaut afin de distinguer les cadres explicitement exportés.

## Lire le fond perdu sur chaque bord

Une TrimBox A4 de 210 × 297 mm centrée dans une BleedBox de 216 × 303 mm laisse 3 mm sur chaque bord. Décaler l’un des cadres modifie les marges individuelles, même si leurs dimensions restent identiques. Comparez les mesures de chaque bord aux exigences de votre imprimeur. Le schéma montre la géométrie des cadres. Ouvrez le PDF lui-même pour vérifier que les fonds ou les images s’étendent dans le fond perdu partout où le visuel doit être imprimé jusqu’au bord.

Si une page doit être modifiée, ajustez le format du document ou les paramètres de fond perdu dans le fichier source, exportez-le à nouveau avec les cadres d’impression, puis vérifiez le nouveau PDF.

[Outils de production d’impression Adobe Acrobat](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
