## Découper un fichier CSV par nombre de lignes

Utilisez cet outil si votre système d’importation limite le nombre de lignes par fichier. Choisissez ou déposez un fichier CSV, indiquez la limite dans **Lignes de données par fichier**, puis cliquez sur **Découper le CSV**. Téléchargez et décompressez l’archive ZIP, puis importez les fichiers CSV dans l’ordre de leur numérotation.

## Exemple avec 2 500 lignes de données

Fixez la limite à 1 000 pour découper `orders.csv` en `orders-part-1.csv`, `orders-part-2.csv` et `orders-part-3.csv`. Les trois fichiers contiennent respectivement 1 000, 1 000 et 500 lignes de données. Chacun reprend l’en-tête d’origine et peut être importé séparément. Si votre système d’importation compte l’en-tête dans sa limite, retirez une ligne à cette limite avant le découpage.

## En-tête, cellules sur plusieurs lignes et formats de fichiers

Le premier enregistrement sert d’en-tête. L’outil suit les règles du format CSV pour les lignes vides et les sauts de ligne à l’intérieur des champs entre guillemets. Une adresse de livraison ou une note de plusieurs lignes dans une cellule entre guillemets reste dans le même enregistrement. Une valeur comme `00123` est conservée telle quelle dans le fichier, même si un tableur l’affiche ensuite comme un nombre.

L’outil conserve le séparateur et l’encodage d’origine des fichiers UTF-8 et des fichiers UTF-16 qui comportent une marque d’ordre des octets (BOM). Le traitement du CSV et la création de l’archive ZIP se font dans votre navigateur. Utilisez l’[Éditeur CSV](../csv-editor/) pour vérifier les en-têtes de colonne ou examiner un fichier avant de le découper. L’outil [Joindre des fichiers CSV par colonne](../join-csv-files/) permet de combiner des tableaux à partir des valeurs d’une colonne commune.
