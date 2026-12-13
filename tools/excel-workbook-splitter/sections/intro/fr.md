## Comment séparer les feuilles Excel en fichiers distincts

Choisissez un classeur `.xlsx` local. Vérifiez les noms et plages utilisées des feuilles, puis sélectionnez les onglets nécessaires. Un onglet sélectionné est téléchargé en un seul fichier XLSX. Plusieurs onglets sont téléchargés dans un ZIP contenant un classeur distinct par feuille. Par exemple, sélectionner January et February produit `January.xlsx` et `February.xlsx`.

Chaque fichier contient une feuille visible avec son nom d’onglet d’origine. L’outil ajuste les noms de fichiers contenant des caractères réservés ou qui seraient identiques. Votre classeur d’origine reste sur votre appareil et demeure inchangé.

## Que deviennent les formules ?

Chaque nouveau classeur contient les valeurs enregistrées des cellules. Une formule faisant référence à un autre onglet conserve son dernier résultat enregistré : vous pouvez ainsi partager un résumé sans la feuille source. La formule elle-même est supprimée. Le navigateur ne recalcule pas le classeur. Si des résultats manquent, les cellules correspondantes sont vides. Recalculez et enregistrez dans Excel avant la division si les valeurs doivent être actualisées.

## Que vérifier avant de partager ?

Seules les feuilles visibles sont sélectionnées au départ. Une feuille masquée ou très masquée devient visible si vous choisissez de l’exporter. **Les lignes et colonnes masquées sont incluses.** Vérifiez les données exportées, y compris les résultats enregistrés provenant d’autres feuilles, avant de les envoyer.

Le texte, les nombres, les dates, les formats numériques courants et les cellules fusionnées sont conservés. Les couleurs, polices, graphiques, images, commentaires, liens et paramètres du classeur sont omis. Cet outil accepte les classeurs XLSX non chiffrés. Pour un ancien fichier, utilisez d’abord [XLS en XLSX](../xls-to-xlsx-converter/).

Pour exporter un CSV par feuille, utilisez l’[exportateur de données de tableur](../spreadsheet-data-export/). Pour diviser un tableau selon le nombre de lignes ou la taille, utilisez le [découpeur CSV](../csv-splitter/).
