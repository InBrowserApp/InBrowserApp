## Votre année de lecture

Sur la [page d’export Goodreads](https://www.goodreads.com/review/import), choisissez **Export Library**. Une fois le téléchargement prêt, enregistrez `goodreads_library_export.csv` et ouvrez-le ici. Utilisez le fichier original pour éviter qu’un tableur ne modifie les dates. Vos critiques et notes privées restent dans votre navigateur.

Comparez le nombre de livres par année, puis choisissez une année pour voir les douze mois, y compris ceux sans livre terminé. Copiez le résumé pour votre journal de lecture ou utilisez le [calculateur de plan de lecture](/fr/tools/reading-plan-calculator/) pour planifier votre prochain livre.

## Quels livres sont comptés ?

Chaque ligne avec `read` dans `Exclusive Shelf` compte une fois, même si `Read Count` est supérieur. L’export ne fournit pas de date distincte pour chaque relecture. Un livre dont `Date Read` manque ou est invalide compte dans le total et apparaît sous **Sans date de fin**. La date d’ajout à la bibliothèque peut être antérieure de plusieurs années et ne la remplace jamais.

Par exemple, si vous avez terminé deux livres en janvier et qu’un troisième n’a pas de date, le total est de trois. Janvier en affiche deux. Vérifiez les dates dans l’[éditeur CSV](/fr/tools/csv-editor/) si une année semble incomplète.

## Calcul des pages, des notes et des auteurs

Le total des pages additionne les entiers positifs de `Number of Pages`. Si les trois livres comptent 240, 310 et un nombre inconnu de pages, le total est de **550 pages pour deux livres**. La moyenne utilise `My Rating` de 1 à 5. Les notes 5, 4 et 0 donnent **4,5 sur 5**, car zéro signifie non noté.

La liste affiche jusqu’à cinq noms de `Author`, classés par nombre de livres lus. Les variantes orthographiques comptent séparément. Les coauteurs mentionnés uniquement dans `Additional Authors` sont exclus.
