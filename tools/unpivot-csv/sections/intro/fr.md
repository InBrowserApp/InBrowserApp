## Convertir une table large en format long

Les rapports de ventes mensuels comportent souvent une colonne par mois. De nombreux graphiques, bases de données et outils d’analyse nécessitent une seule colonne de date et une seule colonne de valeur. Le **dépivotage** répète les identifiants pour chaque mesure. Il conserve les enregistrements individuels sans les additionner.

Collez une plage depuis Excel ou Google Sheets, ou ouvrez un fichier CSV ou TSV en UTF-8. Utilisez une ligne d’en-tête avec un nom distinct pour chaque colonne. Cochez les colonnes à conserver, comme le produit et le magasin. Renommez les deux nouvelles colonnes si nécessaire. L’aperçu suit d’abord l’ordre initial des lignes, puis celui des colonnes.

## Exemple avec deux mois

Pour les en-têtes `Produit,Jan,Fév` et une ligne `Thé,12,9`, conservez Produit et nommez les nouvelles colonnes Mois et Ventes. Les lignes produites sont `Thé,Jan,12` et `Thé,Fév,9`. Dix produits et douze colonnes de mois produisent **120 lignes** lorsque les valeurs vides sont incluses.

Laissez **Ignorer les valeurs vides** désactivé pour conserver les mesures manquantes. Cette option supprime les cellules vides lorsqu’elle est activée, mais conserve les zéros. Pour les identifiants comportant des zéros initiaux, importez le CSV téléchargé comme texte dans votre tableur. À l’export, l’outil ajoute une apostrophe devant les formules potentielles.

## Quand faut-il plutôt transposer ou pivoter ?

Utilisez le [transposeur CSV](../csv-transposer/) pour échanger tous les axes de lignes et de colonnes. Utilisez le [générateur de tableaux croisés](../pivot-table-generator/) pour résumer les enregistrements longs par groupe. Pour un classeur Excel, copiez d’abord la plage ou [exportez la feuille en CSV](../spreadsheet-data-export/).
