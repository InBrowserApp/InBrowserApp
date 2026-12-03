## Vérifier un CSV de produits Shopify avant l’importation

Ouvrez le CSV à importer ou collez-le dans **CSV de produits**. Choisissez **Ajouter des produits** ou **Mettre à jour les produits existants**. L’outil indique la ligne du tableur et les corrections à apporter. Cliquez sur **Essayer un exemple** pour voir une variante en double et un prix invalide. Votre CSV est traité dans votre navigateur.

## Corriger les en-têtes et regrouper les lignes de variantes

Les nouveaux produits nécessitent une colonne `Title`. L’ajout de variantes ou la mise à jour de produits nécessite aussi `URL handle`. L’outil reconnaît les anciens en-têtes courants comme `Handle` et `Variant Price`. Conservez les en-têtes de votre export Shopify, séparez les colonnes par des virgules et enregistrez le fichier en UTF-8.

Regroupez toutes les lignes d’un produit sous la même ancre. Placez le titre sur la première ligne et attribuez à chaque variante une combinaison distincte de valeurs d’option. Par exemple, un vêtement peut avoir une ligne `Black` et une ligne `Blue` sous la même ancre. Pour ajouter une image, utilisez une ligne contenant uniquement l’ancre et les détails de l’image du produit.

## Consulter le rapport et vérifier à nouveau

Repérez le numéro de ligne indiqué dans votre tableur, en comptant l’en-tête comme ligne 1. Corrigez d’abord les erreurs, puis examinez les avertissements liés éventuellement à vos paramètres d’importation. Par exemple, remplacez le prix `$19.99` par `19.99`. Enregistrez ou collez le CSV corrigé et lancez à nouveau **Vérifier le CSV**.

L’outil vérifie le fichier lui-même. Shopify vérifie les paramètres propres à la boutique, les produits et variantes existants et la disponibilité des images pendant l’importation. Consultez le [format CSV de produits Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) pour les définitions des colonnes et un exemple d’export.
