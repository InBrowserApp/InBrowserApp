## Comment comparer deux fichiers Excel ou CSV à l’aide d’une colonne clé

Ouvrez l’ancienne version comme fichier d’origine et la nouvelle version comme fichier mis à jour. Vous pouvez comparer deux classeurs Excel, deux fichiers CSV ou un fichier de chaque type. Si un classeur comporte plusieurs feuilles, choisissez celle à comparer. Placez les noms des colonnes dans la première ligne non vide de chaque feuille ou fichier CSV.

Choisissez une colonne clé dans chaque fichier, par exemple la référence produit (SKU), le numéro de commande ou l’identifiant client. Les deux colonnes clés peuvent porter des noms différents. Dans chaque fichier, chaque ligne doit avoir une clé unique et renseignée. Les clés sont comparées telles qu’elles sont écrites. Ainsi, `0012` et `12` sont deux clés distinctes et le tri des lignes ne change pas le résultat.

## Consulter et exporter les différences

Une ligne ajoutée figure uniquement dans le fichier mis à jour. Une ligne supprimée figure uniquement dans le fichier d’origine. Pour les lignes qui ont la même clé, le rapport indique la valeur d’origine et la valeur mise à jour de chaque champ modifié. Le récapitulatif compte les lignes. Si trois champs changent sur une même ligne, elle compte comme une seule ligne modifiée.

Essayez l’exemple de liste de prix pour voir un prix mis à jour, une référence retirée du catalogue et un nouveau produit. Filtrez l’aperçu par type de changement ou téléchargez le rapport CSV complet. Ouvrez le rapport dans Excel, Google Sheets ou LibreOffice pour le filtrer par changement, clé ou colonne.

## Quelles données sont comparées

Les champs sont associés selon leurs en-têtes de colonne. Si une colonne figure dans une seule version, ses valeurs renseignées apparaissent aussi dans le rapport. Pour Excel, la comparaison porte sur les valeurs affichées, y compris les résultats enregistrés des formules. Utilisez les mêmes unités et formats numériques dans les deux versions pour obtenir un résultat cohérent. Les fichiers sont lus dans votre navigateur.
