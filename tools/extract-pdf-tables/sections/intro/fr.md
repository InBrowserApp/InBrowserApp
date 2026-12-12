## Comment extraire un tableau d’un PDF

Ouvrez un PDF contenant une facture, un relevé bancaire ou un rapport. Sur la page du tableau, tracez un cadre autour des en-têtes et des lignes. Choisissez **Utiliser toute la page** si elle contient uniquement le tableau.

Consultez l’**Aperçu du tableau** pour voir comment les données s’afficheront dans un tableur. Si deux colonnes sont réunies ou si une valeur se trouve dans la mauvaise colonne, ouvrez **Ajuster les séparateurs de colonnes** et placez le séparateur dans l’espace entre les deux. Choisissez **Télécharger le fichier Excel** pour obtenir un classeur XLSX modifiable ou **Télécharger le CSV** pour obtenir un fichier UTF-8 à importer dans une autre application.

## Combiner un tableau sur plusieurs pages PDF

Si un relevé ou un rapport répète la même disposition de tableau, ouvrez la première page du tableau. Sélectionnez son en-tête et ses lignes, en laissant les numéros et pieds de page hors du cadre. Vérifiez les séparateurs de colonnes, choisissez **Combiner les pages**, définissez la **Dernière page** et sélectionnez **Prévisualiser le tableau combiné**. L’outil applique la même zone et les mêmes séparateurs à chaque page consécutive.

Par exemple, si les pages 2 à 5 commencent toutes par `Date`, `Description` et `Montant`, le résultat conserve un en-tête et ignore trois lignes répétées. **Ignorer les premières lignes identiques** ne concerne que la première ligne de chaque page suivante lorsque toutes les cellules correspondent. Désactivez cette option pour un tableau sans en-tête. Les transactions en double ailleurs restent dans le tableau.

Vérifiez les limites entre pages dans l’aperçu. La copie et le téléchargement incluent tout le tableau combiné, sans les étiquettes de page. Si les colonnes se décalent, si l’en-tête occupe plusieurs lignes ou si un enregistrement se poursuit à la page suivante, vérifiez ces lignes manuellement. Vous pouvez exporter séparément les dispositions différentes. Une page sans texte sélectionnable dans la zone choisie arrête l’opération et affiche son numéro.

## Quels PDF donnent les meilleurs résultats

L’outil lit le texte sélectionnable dans la zone choisie et le répartit en lignes et en colonnes. Les tableaux à quadrillage visible ou au texte bien aligné donnent les meilleurs résultats. Pour un PDF numérisé, appliquez d’abord l’OCR afin de rendre son texte sélectionnable. Vérifiez les totaux et les identifiants dans l’aperçu avant de les utiliser dans un tableur.

Vous pouvez sélectionner un autre tableau et l’exporter séparément sans rouvrir le PDF. Le PDF et les données extraites sont traités dans votre navigateur.

Le fichier Excel conserve sous forme de texte les identifiants qui commencent par un zéro. Le CSV ajoute une apostrophe devant les valeurs qui ressemblent à des formules pour que les tableurs les lisent comme des données.
