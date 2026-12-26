## Extraire les liens hypertextes d’Excel

Choisissez un fichier `.xlsx` ou `.xlsm` non chiffré jusqu’à 32 Mio. Sélectionnez une feuille ou recherchez par destination, adresse de cellule ou texte du lien. Copiez une destination, toutes les correspondances à raison d’une par ligne ou téléchargez un CSV avec feuille, cellule, destination et texte. Les liens répétés conservent leurs emplacements d’origine.

Par exemple, un catalogue peut afficher **Manuel** en B7 alors que la destination réelle est `https://example.org/manual.pdf`. Exporter seulement le texte visible perdrait cette adresse. Un lien interne comme `#Prices!A1` pointe vers une cellule du même classeur.

## Quels liens sont inclus ?

L’outil lit les liens insérés dans les cellules et les formules directes comme `=HYPERLINK("https://example.org","Guide")` avec une destination entre guillemets. Une plage liée apparaît une fois avec le texte de sa première cellule. Les valeurs enregistrées peuvent différer de la mise en forme affichée dans Excel. Les chemins relatifs restent relatifs.

Les formules construisant une destination à partir d’autres cellules ne sont pas évaluées. Examinez-les dans l’[extracteur de formules Excel](../excel-formula-extractor/). Les liens sur les images et formes sont exclus. Pour les adresses en texte brut, collez les cellules dans l’[extracteur d’URL](../url-extractor/).

Le traitement reste dans ce navigateur. Vérifiez les destinations avant utilisation. Pour éviter que le texte soit interprété comme une formule, l’export CSV peut ajouter une apostrophe en début de champ ou après un séparateur, même au sein d’une adresse de destination. Pour obtenir l’adresse d’origine, copiez-la depuis les résultats.
