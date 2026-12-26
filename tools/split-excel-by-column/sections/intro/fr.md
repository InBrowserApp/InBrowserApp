## Diviser une feuille Excel en plusieurs fichiers

Ouvrez un classeur XLSX, choisissez une feuille visible et sélectionnez la colonne qui définit les groupes. Vérifiez les valeurs, le nombre de lignes et les noms avant de télécharger le ZIP. Extrayez l’archive pour obtenir un fichier Excel par groupe. Le traitement reste dans votre navigateur.

Par exemple, une liste de commandes comporte trois lignes avec les régions Est, Ouest et Est. Choisissez la colonne des régions pour obtenir deux fichiers. Le fichier Est contient la première et la troisième commande dans leur ordre initial. Le fichier Ouest ne contient que la deuxième. Chaque fichier commence par le même en-tête.

## Comment les lignes sont regroupées

La première ligne non vide sert d’en-tête. Les lettres des colonnes permettent de distinguer les intitulés identiques ou manquants. Les lignes vides sont ignorées. Les lignes dont la cellule de regroupement est vide vont dans un fichier distinct. Les majuscules, les minuscules et les espaces sont pris en compte. Un nombre et les mêmes chiffres enregistrés sous forme de texte sont des valeurs distinctes. Les fichiers sont numérotés pour éviter que des noms similaires ne se remplacent.

Choisissez une colonne comportant au maximum 500 groupes. Si un identifiant de commande unique crée trop de fichiers, essayez une région ou un service. Pour les onglets existants, utilisez le [séparateur de classeur Excel](../excel-workbook-splitter/). Pour des parties de taille fixe, utilisez le [séparateur CSV](../csv-splitter/).

## Contenu des nouveaux classeurs

Chaque fichier contient les lignes sélectionnées avec leurs valeurs enregistrées et leurs formats numériques. Les formules, liens, commentaires, styles visuels et graphiques sont omis. Si les formules n’ont pas de résultat enregistré, recalculez et enregistrez le classeur dans Excel. Annulez la fusion des cellules avant la séparation.

**Les lignes masquées ou filtrées et les colonnes masquées sont incluses et deviennent visibles.** Supprimez les colonnes sensibles et vérifiez les fichiers exportés avant de les partager. Les feuilles masquées sont ignorées.
