## Comment combiner des feuilles Excel

Ouvrez un classeur XLSX et choisissez les feuilles à ajouter. Vérifiez le nombre de lignes et le premier enregistrement de chaque feuille sélectionnée. Activez les noms des feuilles sources si vous souhaitez retrouver l’origine de chaque ligne, puis téléchargez le classeur combiné.

Les lignes suivent l’ordre initial des feuilles. Les doublons sont conservés. Pour combiner d’abord des fichiers séparés, utilisez [Fusionner des fichiers Excel](../merge-excel-files/). Pour séparer un classeur en fichiers individuels, utilisez [Séparer un classeur Excel](../excel-workbook-splitter/).

## Que se passe-t-il si les colonnes diffèrent ?

La première ligne non vide de chaque feuille fournit les en-têtes. Si janvier contient `ID, Item, Units` et février `Item, ID, Region`, le résultat contient `ID, Item, Units, Region`. Les identifiants de février sont alignés sur ceux de janvier et les champs absents restent vides. La colonne facultative `source_sheet` indique la feuille d’origine. Un suffixe évite les conflits de noms.

Utilisez un tableau par feuille avec des en-têtes texte uniques. Les espaces au début et à la fin sont ignorés, mais `SKU` et `sku` sont des colonnes distinctes. Supprimez les lignes de titre, annulez la fusion des cellules et nommez les colonnes sans nom. Les lignes vides sont ignorées. Désélectionnez les feuilles récapitulatives pour éviter d’inclure les totaux comme enregistrements.

## Que contient le téléchargement ?

Le nouveau fichier XLSX contient les valeurs et les formats numériques. Les formules sont remplacées par leurs derniers résultats enregistrés. Si des résultats manquent ou sont périmés, recalculez et enregistrez d’abord le fichier dans Excel. Les graphiques, styles, commentaires et liens sont omis.

Les feuilles masquées sont exclues. **Les lignes et colonnes masquées des feuilles sélectionnées deviennent visibles.** Vérifiez le résultat avant de le partager. Le classeur est traité localement dans votre navigateur.
