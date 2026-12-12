## Comment fusionner des fichiers CSV avec un seul en-tête

Choisissez au moins deux fichiers CSV ou TSV, ou déposez-les ensemble. La première ligne de chaque fichier fournit les noms des colonnes. L’aperçu montre comment les données s’alignent. Utilisez les flèches pour modifier l’ordre des fichiers, puis sélectionnez **Télécharger le CSV fusionné**. Les lignes de chaque fichier gardent leur ordre d’origine, doublons compris.

## Et si les colonnes sont dans un ordre différent ?

Essayez les rapports mensuels. Janvier contient `Order ID,Item,Units`. Février contient `Item,Order ID,Region`. Le fichier fusionné comporte quatre colonnes dans cet ordre : `Order ID,Item,Units,Region`. Les numéros de commande de février figurent sous `Order ID`, même si cette colonne a changé de place. La région de janvier et les unités de février restent vides.

Les colonnes apparaissent dans l’ordre où elles sont rencontrées. Les espaces autour d’un en-tête sont ignorés, mais `SKU` et `sku` sont des colonnes distinctes. Renommez les en-têtes vides ou répétés dans l’[Éditeur CSV](../csv-editor/) avant la fusion. Pour retrouver le rapport d’origine d’une ligne, sélectionnez **Inclure le nom du fichier source dans chaque ligne**. Une colonne nommée `source_file` est ajoutée, avec un suffixe numérique si ce nom existe déjà.

## Ajouter des lignes ou faire correspondre des enregistrements par identifiant ?

Ajoutez des lignes lorsque chaque fichier contient un autre lot d’enregistrements du même type, comme des commandes de différents mois. Si un fichier contient les commandes et un autre les coordonnées des clients, utilisez [Joindre des fichiers CSV par colonne](../join-csv-files/) pour les faire correspondre par identifiant client. Pour diviser le fichier fusionné en fichiers plus petits à importer, utilisez le [Découpeur CSV](../csv-splitter/).

## Quels formats CSV sont pris en charge ?

Utilisez UTF-8 ou UTF-16 avec une marque d’ordre des octets. L’outil détecte les séparateurs courants, notamment les virgules, points-virgules, tabulations et barres verticales. Si les virgules décimales perturbent la détection, placez `sep=;` sur une ligne distincte avant l’en-tête pour imposer le point-virgule comme séparateur. Il conserve les sauts de ligne entre guillemets dans une cellule et ignore les lignes vides. Le fichier téléchargé est un CSV séparé par des virgules, encodé en UTF-8 avec une marque d’ordre des octets. Les valeurs comme `00123` conservent leurs zéros dans le CSV. Importez cette colonne en tant que texte pour garder les zéros visibles dans un tableur.

La fusion s’effectue dans votre navigateur. Les valeurs des cellules sont conservées, y compris le texte qu’un tableur pourrait exécuter comme formule. Examinez les fichiers de sources inconnues avant d’ouvrir le résultat dans un tableur.
