## Comment fusionner des sous-titres bilingues

1. Choisissez les deux fichiers de sous-titres de la même vidéo. Les deux emplacements acceptent les formats SRT et WebVTT.
2. Placez la langue que vous voulez lire en premier dans **Sous-titres du haut**. Sélectionnez **Inverser l’ordre** si vous préférez afficher l’autre langue au-dessus.
3. Vérifiez l’aperçu bilingue, puis sélectionnez **Télécharger le SRT**. Les deux fichiers de sous-titres et le résultat fusionné restent sur votre appareil.

## Comment sont regroupés les sous-titres qui se chevauchent

L’outil s’appuie sur les horodatages pour déterminer quels textes afficher ensemble. Si un sous-titre s’affiche de 2 à 6 secondes et l’autre de 4 à 8 secondes, les deux langues apparaissent de 4 à 6 secondes. Le premier sous-titre s’affiche seul de 2 à 4 secondes, puis l’autre s’affiche seul de 6 à 8 secondes. Cela fonctionne aussi lorsqu’un sous-titre long couvre plusieurs sous-titres plus courts dans l’autre langue.

## Préparer les fichiers pour un résultat lisible

Utilisez des sous-titres de la même version de la vidéo et synchronisez-les avant de les fusionner. Le SRT conserve le texte et la mise en forme de base en gras, en italique et en souligné. Les positions, les feuilles de style et les identifiants des sous-titres WebVTT restent dans le fichier source. L’outil lit les fichiers UTF-8 et les fichiers UTF-16 avec une marque d’ordre des octets (BOM), puis enregistre le résultat en UTF-8. Pour ouvrir un fichier dans un ancien encodage ou convertir un autre format de sous-titres textuels, utilisez **Convertisseur de sous-titres**.
