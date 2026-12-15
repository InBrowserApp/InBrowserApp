## Comment transposer un fichier CSV ou une feuille de calcul ?

Ouvrez un fichier CSV ou TSV, ou collez des cellules copiées depuis Excel ou Google Sheets. Sélectionnez **Transposer le tableau**. La première ligne devient la première colonne. Une liste sur une seule colonne tient alors sur une seule ligne. Les valeurs gardent leur ordre et le fichier d’origine reste sur votre appareil.

Ce relevé de ventes comporte trois lignes et quatre colonnes.

```csv
Produit,Janv.,Févr.,Mars
Thé,18,21,16
Café,24,19,25
```

Après la transposition, chaque mois occupe une ligne. Le résultat comporte quatre lignes et trois colonnes.

```csv
Produit,Thé,Café
Janv.,18,24
Févr.,21,19
Mars,16,25
```

## Que deviennent les en-têtes, les guillemets et les cellules manquantes ?

Chaque ligne devient une colonne avec toutes ses cellules, y compris les en-têtes et les valeurs en double. Dans les champs entre guillemets, l’outil conserve les séparateurs, les guillemets doubles échappés et les sauts de ligne. Il complète les lignes courtes à droite avec des cellules vides jusqu’à la largeur de la ligne la plus longue. Le tableau transposé est limité à un million de cellules, y compris les cellules vides ainsi ajoutées.

Si le nombre de colonnes de l’aperçu est incorrect, choisissez le séparateur manuellement. Vous pouvez utiliser une virgule, une tabulation, un point-virgule ou une barre verticale. Pour une plage de cellules copiée depuis un tableur, choisissez **Tabulation**. Les fichiers peuvent être encodés en UTF-8 ou en UTF-16 avec une marque d’ordre des octets (BOM). Pour filtrer des lignes ou réorganiser certaines colonnes au préalable, ouvrez l’[Éditeur CSV](/fr/tools/csv-editor/).

## Copier le tableau ou télécharger un fichier

**Copier le tableau** sépare les cellules par des tabulations pour que vous puissiez les coller dans un tableur. Lors de la copie, l’outil ajoute une apostrophe devant les identifiants comme `00123` et les valeurs commençant par `=`, `+`, `-` ou `@` afin que le tableur les traite comme du texte.

Téléchargez le fichier délimité pour conserver les valeurs d’origine, y compris les zéros initiaux, sans ajouter ces apostrophes. À l’ouverture du fichier, le tableur peut interpréter certaines valeurs comme des dates, des nombres ou des formules. Si vous n’avez pas confiance dans la source des données, importez-les en tant que texte. Pour créer un classeur Excel, ouvrez le fichier téléchargé dans le [Convertisseur CSV / TSV en XLSX](/fr/tools/csv-to-xlsx-converter/).
