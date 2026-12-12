## Découper un fichier CSV par taille ou nombre de lignes

Choisissez **Taille du fichier** lorsqu’un formulaire limite la taille de chaque CSV. Choisissez **Nombre de lignes** lorsque l’outil d’importation limite le nombre d’enregistrements. Sélectionnez **Découper le CSV**, téléchargez le ZIP et décompressez les fichiers numérotés avant de les importer dans l’ordre.

## Comment découper un CSV en fichiers de 5 MB maximum

Réglez **Taille maximale par CSV** sur `5` et sélectionnez **MB**. Chaque fichier extrait peut contenir jusqu’à 5 000 000 d’octets. Pour une limite de 500 KB, sélectionnez **KB** et saisissez `500`. Un KB vaut 1 000 octets. La limite s’applique à chaque CSV avant compression : le ZIP lui-même peut donc être plus grand ou plus petit.

Chaque partie contient l’en-tête. L’outil compte les octets effectivement encodés, y compris les guillemets, les fins de ligne, la marque d’ordre des octets et la directive de séparateur si elles sont présentes. Lorsque l’enregistrement suivant dépasserait la limite, il commence un nouveau fichier. Une longue note peut réduire le nombre de lignes dans une partie. Si un enregistrement et son en-tête ne tiennent pas dans une partie vide, le message indique la ligne de données et le nombre d’octets nécessaires. Augmentez la limite ou modifiez cette ligne avant de réessayer.

## Exemple avec 2 500 lignes de données

Fixez la limite à 1 000 pour découper `orders.csv` en `orders-part-1.csv`, `orders-part-2.csv` et `orders-part-3.csv`. Les trois fichiers contiennent respectivement 1 000, 1 000 et 500 lignes de données. Chacun reprend l’en-tête d’origine et peut être importé séparément. Si votre système d’importation compte l’en-tête dans sa limite, retirez une ligne à cette limite avant le découpage.

## En-tête, cellules sur plusieurs lignes et formats de fichiers

Le premier enregistrement sert d’en-tête. L’outil suit les règles du format CSV pour les lignes vides et les sauts de ligne à l’intérieur des champs entre guillemets. Une adresse de livraison ou une note de plusieurs lignes dans une cellule entre guillemets reste dans le même enregistrement. Une valeur comme `00123` est conservée telle quelle dans le fichier, même si un tableur l’affiche ensuite comme un nombre.

L’outil conserve le séparateur et l’encodage d’origine des fichiers UTF-8 et des fichiers UTF-16 qui comportent une marque d’ordre des octets (BOM). Le traitement du CSV et la création de l’archive ZIP se font dans votre navigateur. Utilisez l’[Éditeur CSV](../csv-editor/) pour vérifier les en-têtes de colonne ou modifier un long enregistrement. Pour réunir les parties, utilisez [Fusionner des fichiers CSV](../merge-csv-files/) en conservant les fichiers dans l’ordre numérique.
