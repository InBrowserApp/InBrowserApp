## Calculer un chiffre de contrôle manquant

Choisissez le format du numéro complet. Collez un identifiant par ligne, sans oublier les zéros initiaux. Par exemple, sélectionnez **GTIN-13 (EAN-13) / GLN** et saisissez `400638133393`. Le calculateur ajoute `1` pour obtenir `4006381333931`. Saisissez le numéro complet pour vérifier son dernier chiffre.

Un numéro à 12 chiffres peut être un UPC-A complet ou les 12 premiers chiffres d’un EAN-13. Le format choisi détermine l’opération. Pour une liste de formats mixtes, vérifiez chaque format séparément.

## Quel format GS1 choisir ?

- **GTIN-8 (EAN-8)** : 7 chiffres et un chiffre de contrôle. Le code UPC-E compressé suit d’autres règles.
- **GTIN-12 (UPC-A)** : 11 chiffres et un chiffre de contrôle.
- **GTIN-13 (EAN-13)** et **GLN** : 12 chiffres et un chiffre de contrôle. Un GLN identifie une entité ou un lieu.
- **GTIN-14** : 13 chiffres et un chiffre de contrôle ; il identifie souvent une caisse de produits.
- **SSCC** : 17 chiffres et un chiffre de contrôle pour identifier une unité logistique telle qu’une palette. Omettez l’identifiant d’application `(00)`.

## Fonctionnement du chiffre de contrôle GS1

En partant du chiffre le plus à droite **avant** le chiffre de contrôle, multipliez alternativement par 3 et par 1, puis additionnez les produits. Pour `400638133393`, la somme est 89. En ajoutant 1, on obtient 90, le multiple de dix suivant. Si la somme se termine déjà par zéro, le chiffre de contrôle est 0.

Une erreur peut se trouver à n’importe quelle position. Comparez le numéro entier à la source avant de le modifier. Un chiffre de contrôle valide ne prouve pas que GS1 a attribué le numéro ni qu’il appartient à une entreprise donnée.

Dans un tableur, définissez la colonne de destination au format texte pour conserver les zéros initiaux et les longs numéros. Utilisez le [générateur de codes-barres](/fr/tools/barcode-generator/) pour créer un code ou l’[analyseur de codes GS1](/fr/tools/gs1-barcode-parser/) pour séparer les champs d’une lecture.
