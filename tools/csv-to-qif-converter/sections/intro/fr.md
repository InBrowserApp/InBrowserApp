## Convertir un relevé bancaire en QIF

Ouvrez un export CSV ou TSV pour un seul compte et une seule devise. Si un titre précède le tableau, sélectionnez la ligne contenant les noms des colonnes. Associez la date, le bénéficiaire et le montant. Si les débits et crédits occupent deux colonnes, associez les retraits aux sorties et les dépôts aux entrées.

Comparez les totaux au relevé. Un achat doit être négatif et un dépôt positif. Si la banque indique les achats par carte en positif, inversez les signes de la colonne unique de montants. Pour `1,234`, choisissez explicitement le séparateur décimal et vérifiez si l’aperçu indique l’entier 1234 ou le nombre décimal 1.234.

## Choisir séparément les dates d’entrée et de sortie

Dans un CSV où le jour vient en premier, `03/04/2026` signifie le 3 avril. Avec une sortie QIF où le mois vient en premier, la date devient `D04/03/2026`. Choisissez le même ordre dans le logiciel destinataire. Vérifiez le premier enregistrement avant l’import complet.

Pour un paiement de 48.25, `T-48.25` indique le montant signé. Les lignes `P`, `M` et `L` contiennent le bénéficiaire, le mémo et la catégorie. Chaque opération se termine par `^`. Les sauts de ligne dans les champs deviennent des espaces. Deux-points peuvent séparer une catégorie d’une sous-catégorie, comme dans `Food:Groceries`.

## Que puis-je importer ?

Le fichier téléchargé est un fichier Quicken Interchange Format en UTF-8 pour un compte bancaire, de carte de crédit ou d’espèces. Choisissez le compte et la devise correspondants dans votre logiciel. La prise en charge dépend du logiciel et de sa version. Vérifiez les doublons avant d’importer deux fois les mêmes dates.

Le fichier peut contenir jusqu’à 50 000 lignes de données et mesurer 8 Mio. Chaque ligne représente une opération. Les transactions d’investissement, les transferts entre comptes et les catégories ventilées ne sont pas pris en charge. Corrigez les lignes avec l’[éditeur CSV](/fr/tools/csv-editor/). Si votre logiciel exige des détails de compte et un code de devise, utilisez [CSV en OFX](/fr/tools/csv-to-ofx-converter/). Pour examiner un QIF existant, utilisez [QIF en CSV](/fr/tools/qif-to-csv-converter/).
