## Convertir les lettres et numéros de colonnes Excel

Saisissez une lettre de colonne comme `AA`, un numéro comme `27` ou une référence de cellule comme `$AA$12`. Les trois désignent la même colonne. Collez plusieurs entrées pour les convertir dans l’ordre. Copiez le résultat souhaité pour coller une valeur par ligne dans une feuille de calcul.

Par exemple, `Z AA 52 $BC$7` donne les lettres **Z, AA, AZ, BC** et les numéros de colonnes **26, 27, 52, 55**. Le convertisseur conserve les doublons et ignore la ligne pour calculer la colonne. Utilisez des références individuelles sans nom de feuille ni plage.

## Pourquoi AA suit-il Z ?

Excel attribue les valeurs 1 à 26 aux lettres A à Z. Chaque position à gauche vaut 26 fois plus. Par exemple, `BC = 2 × 26 + 3 = 55`. Pour convertir un numéro en lettres, soustrayez un avant de calculer le reste modulo 26. Un reste nul représente ainsi A.

Les feuilles Excel modernes vont de **A à XFD** (1 à 16384) et comptent jusqu’à 1048576 lignes. Dans Excel, `=COLONNE(BC7)` renvoie 55.

## Numéros de colonnes et indices à partir de zéro

Excel numérote la première colonne 1. De nombreux langages de programmation numérotent le premier élément d’un tableau 0 : BC correspond donc à l’indice 54 dans une ligne commençant en A. Pour une sélection commençant plus loin, soustrayez plutôt le numéro de sa première colonne.

Utilisez la [visionneuse Excel](/tools/xlsx-viewer/) pour vérifier un classeur ou l’[éditeur CSV](/tools/csv-editor/) pour examiner l’ordre des champs d’un fichier de données.
