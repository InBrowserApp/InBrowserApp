## Créer un tableau croisé dynamique à partir de CSV

Collez des cellules Excel ou Google Sheets avec la ligne d’en-tête, ou ouvrez un fichier CSV ou TSV UTF-8. Donnez un nom distinct à chaque colonne. Si les colonnes semblent incorrectes, sélectionnez explicitement le séparateur. Pour utiliser un classeur, [exportez d’abord une feuille en CSV](/fr/tools/spreadsheet-data-export/).

Pour un rapport de ventes, choisissez **Région** pour les lignes et **Article** pour les colonnes. Sélectionnez **Somme** et utilisez **Quantité** comme valeur. Si la région Nord a deux commandes de thé de 2 et 5 unités et une commande de café de 3, sa ligne affiche 7 pour le thé, 3 pour le café et 10 au total. Choisissez **Compter les lignes** pour compter les trois commandes. Laissez les colonnes non définies pour un résultat par région.

## Fonctionnement des totaux et cellules vides

Chaque total utilise les enregistrements d’origine. Par exemple, un groupe de valeurs 2 et 4 et un groupe contenant seulement 12 ont une moyenne globale de **6**, calculée par `(2 + 4 + 12) / 3`. La moyenne des deux moyennes de groupe donnerait à tort 7,5.

Le nombre de lignes inclut les enregistrements aux valeurs vides. Somme, moyenne, minimum et maximum ignorent les valeurs vides. Un résultat vide signifie qu’aucun enregistrement n’a contribué. Zéro est un résultat calculé. Les libellés de groupe vides forment leur propre groupe. La casse est prise en compte et les groupes apparaissent dans l’ordre de première apparition.

## Copier ou télécharger le résumé

Choisissez le point ou la virgule décimale utilisée par vos nombres. Supprimez d’abord séparateurs de milliers, symboles monétaires et unités. Les moyennes sont arrondies à 12 chiffres significatifs. Copiez le tableau en texte séparé par tabulations pour un tableur ou téléchargez un CSV UTF-8. L’export contient des valeurs sans formules. Les libellés pouvant commencer une formule reçoivent une apostrophe initiale.

Vos données restent dans ce navigateur. La limite d’entrée est de 256 Kio, 100 colonnes et 50 000 cellules. S’il y a trop de groupes, essayez un champ moins détaillé ou filtrez les données dans l’[éditeur CSV](/fr/tools/csv-editor/).
