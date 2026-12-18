## Extraire un tableau d’une page web

Copiez le tableau dans votre navigateur et collez-le dans la zone source. Si le presse-papiers contient du HTML, le convertisseur utilise ce balisage. Si vous ne voyez que du texte brut, copiez l’élément `<table>` du code source de la page ou ouvrez un fichier HTML UTF-8 enregistré. Une adresse web seule ne charge pas la page.

S’il y a plusieurs tableaux, choisissez-en un. L’aperçu affiche jusqu’à 10 lignes. Copiez ou téléchargez pour obtenir tout le tableau sélectionné, y compris les lignes d’en-tête. Le fichier téléchargé contient une marque d’ordre des octets UTF-8 pour aider les tableurs à reconnaître les textes en d’autres langues.

## Comment les cellules deviennent des champs CSV

Chaque `<tr>` devient une ligne. Une cellule contenant `Thé, vert` suivie d’une quantité de `2` devient `"Thé, vert","2"`. Les guillemets doubles à l’intérieur d’une valeur sont doublés. Les sauts de ligne issus de `<br>` restent dans le champ entre guillemets. Utilisez l’[éditeur CSV](/fr/tools/csv-editor/) pour vérifier ou modifier les valeurs une par une.

Une cellule fusionnée conserve son texte dans la position en haut à gauche. Les autres positions couvertes par `rowspan` ou `colspan` sont vides. Les lignes courtes sont complétées par des champs vides. Les tableaux imbriqués sont listés séparément et leur texte est exclu du tableau parent.

## Qu’est-ce qui est exporté ?

Le convertisseur lit la structure HTML localement. Il n’exécute pas de scripts, ne récupère pas d’images et n’applique pas de CSS. Il ignore les éléments portant l’attribut `hidden`. Les liens fournissent leur texte. Les couleurs, formules et commandes interactives ne sont pas reproduites.

Une apostrophe est ajoutée devant les valeurs ressemblant à des formules de tableur. Vérifiez les données non fiables avant de les ouvrir et importez les identifiants comme texte pour conserver les zéros initiaux. Pour la conversion inverse, utilisez [CSV vers tableau HTML](/fr/tools/csv-to-html-table-converter/).
