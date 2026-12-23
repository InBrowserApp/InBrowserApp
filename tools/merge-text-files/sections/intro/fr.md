## Comment combiner des fichiers texte dans l’ordre

Choisissez au moins deux fichiers ou déposez-les ensemble. Ajoutez-en si nécessaire, puis montez ou descendez chaque fichier. Triez par nom pour placer `part2.txt` avant `part10.txt`. Vérifiez l’aperçu et téléchargez un fichier UTF-8 unique. Vos originaux restent inchangés.

## Quel séparateur choisir ?

- **Saut de ligne** commence le fichier suivant sur une nouvelle ligne. Si le texte précédent se termine déjà par un saut de ligne, aucun saut supplémentaire n’est ajouté. Cela convient aux journaux quotidiens ou aux listes.
- **Ligne vide** laisse au moins une ligne vide entre les sections. Utilisez-la pour des notes ou chapitres Markdown.
- **Sans séparateur** joint directement les textes. Par exemple, les fichiers contenant `sun` et `rise` deviennent `sunrise`.

Activez les titres de fichiers pour identifier la source de chaque section. Les sauts de ligne existants sont conservés. Les nouveaux utilisent LF. Avec les titres activés, chacun commence sur sa propre ligne même sans séparateur.

## Encodage du texte et limites

Ajoutez jusqu’à 100 fichiers totalisant 20 Mio. Utilisez UTF-8 ou UTF-16 avec une marque d’ordre des octets (BOM). L’outil retire la BOM initiale de chaque fichier et écrit en UTF-8 sans BOM. Pour les anciens encodages, utilisez d’abord le [convertisseur d’encodage de texte](/fr/tools/text-encoding-converter/).

Cet outil combine du texte brut. Pour ne conserver qu’un en-tête lors de l’ajout de tableaux, utilisez [fusionner des fichiers CSV](/fr/tools/merge-csv-files/). Pour reconstituer des parties binaires numérotées, utilisez l’[outil de division et assemblage de fichiers](/fr/tools/file-splitter-joiner/).
