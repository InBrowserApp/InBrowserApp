## Comment convertir un fichier CSV en Parquet

Déposez un fichier CSV encodé en UTF-8 ou sélectionnez **Choisir un fichier CSV**. Le convertisseur détecte les séparateurs courants, dont la virgule, le point-virgule, la tabulation et la barre verticale. Si nécessaire, corrigez la détection à l’aide du menu **Séparateur**. Laissez l’option d’en-tête cochée pour reprendre les noms de colonnes de la première ligne. Décochez-la si cette ligne contient des données. Essayez le fichier d’exemple pour voir le résultat sans ouvrir vos propres données.

Vérifiez les types de colonnes et les exemples de valeurs, puis sélectionnez **Télécharger le fichier Parquet**. Le fichier Apache Parquet utilise la compression Snappy. Vous pouvez l’interroger avec DuckDB ou le lire en Python avec pandas et PyArrow. Parquet stocke les données par colonne, ce qui permet aux moteurs d’analyse de lire uniquement les colonnes utiles à une requête.

## Types de colonnes et zéros initiaux

Le format CSV stocke les valeurs sous forme de texte. Le convertisseur examine toutes les lignes de données pour déterminer le type Parquet de chaque colonne parmi le texte, l’entier signé sur 64 bits, le nombre à virgule flottante en double précision, le booléen (`true` ou `false`) et la date ISO (`YYYY-MM-DD`). Les champs vides et les cellules manquantes deviennent des valeurs nulles. Vous pouvez choisir **Texte** ou un autre type disponible compatible avec les valeurs de la colonne.

Les suites de chiffres qui commencent par un zéro sont traitées comme du texte par défaut. Gardez ce type pour les codes postaux, les codes produit et les identifiants client afin qu’une valeur comme `00123` reste `00123`. En entier, la valeur devient `123`. Les nombres en double précision peuvent arrondir certaines décimales. Pour conserver exactement l’écriture d’un nombre décimal, choisissez **Texte**.

## Traitement local et conversion de Parquet en CSV

La lecture et la conversion s’effectuent en arrière-plan dans votre navigateur. Rien n’est envoyé. La taille maximale du fichier dépend de la mémoire disponible dans votre navigateur. Ouvrez la Visionneuse Parquet depuis le lien de cette page pour vérifier le schéma obtenu, parcourir les lignes ou exporter l’intégralité du fichier Parquet en CSV.
