## Comment combiner des fichiers Excel dans un classeur

Choisissez ou déposez au moins deux fichiers XLSX. Utilisez les flèches pour ordonner les classeurs, vérifiez la liste des nouveaux onglets et téléchargez `merged.xlsx`. Chaque classeur apporte ses feuilles visibles dans leur ordre d’origine. Vos fichiers restent dans le navigateur.

Par exemple, si janvier et février ont chacun une feuille nommée `Sales`, le nouveau classeur contient `Sales` et `Sales (2)`. Les doublons sont comparés sans tenir compte de la casse. Les noms longs sont raccourcis si nécessaire pour respecter la limite Excel de 31 caractères.

## Que deviennent les formules et les données masquées ?

Le classeur conserve les valeurs des cellules et les formats numériques. Les formules deviennent leurs derniers résultats enregistrés. Un résultat peut être périmé ou vide s’il n’a jamais été enregistré. Recalculez et enregistrez chaque source dans Excel avant la fusion. Graphiques, commentaires, hyperliens et styles visuels sont supprimés.

Les feuilles masquées sont ignorées. **Les lignes et colonnes masquées des feuilles visibles sont incluses.** Les résultats de formules enregistrés peuvent aussi révéler des données d’une feuille masquée. Vérifiez le fichier téléchargé avant de le partager.

## Quels classeurs puis-je fusionner ?

Utilisez des fichiers XLSX ordinaires et non chiffrés. Pour les anciens fichiers, utilisez le [convertisseur XLS en XLSX](/fr/tools/xls-to-xlsx-converter/). Tous les classeurs doivent utiliser le même système de dates. Mélanger les systèmes 1900 et 1904 peut décaler les dates de 1 462 jours.

Cet outil conserve les feuilles séparées. Pour empiler les lignes sous un seul en-tête, exportez les feuilles en CSV et utilisez [fusionner des fichiers CSV](/fr/tools/merge-csv-files/). Pour enregistrer les onglets dans des classeurs distincts, utilisez le [séparateur de classeur Excel](/fr/tools/excel-workbook-splitter/).
