## Générer des codes QR à partir d’une liste ou d’un tableur

Collez un lien, un numéro de billet ou un numéro d’inventaire par ligne. Pour nommer les fichiers, copiez deux colonnes à la fois dans Excel ou Google Sheets. Placez le nom du fichier dans la première colonne et le contenu à encoder dans la seconde. Excluez la ligne d’en-tête. La tabulation entre les deux cellules sépare le nom de la valeur.

Par exemple, si la première ligne contient `Desk 7` et `https://example.org/7`, le premier fichier PNG s’appellera `001-Desk 7.png`. La lecture du code renvoie uniquement l’URL. Avec une seule colonne de valeurs, vous obtenez des fichiers numérotés comme `001.png`. La numérotation permet de distinguer les fichiers qui portent le même nom. Le générateur ignore les lignes vides et remplace les caractères susceptibles de poser problème dans les noms de fichiers.

## Quel format choisir, PNG ou SVG ?

Les images PNG de 768 × 768 pixels conviennent aux documents et aux diapositives. Choisissez le format SVG pour redimensionner les codes avant l’impression tout en gardant des contours nets. Conservez la marge blanche autour de chaque code. Pour imprimer une planche d’étiquettes avec des légendes, utilisez l’outil [Création d’étiquettes code-barres et QR par lot](/fr/tools/bulk-barcode-label-generator/).

## Vérifier les codes avant de les partager

Les codes QR générés sont statiques. Le navigateur encode directement le texte fourni sans ouvrir les liens ni créer de redirections. Pour modifier l’adresse encodée, vous devez générer une nouvelle image. Toute personne disposant de l’image peut lire son contenu.

Pour limiter la consommation de mémoire, chaque lot peut contenir jusqu’à 500 lignes. Chaque valeur doit tenir sur une ligne et ne contenir aucune tabulation. Au niveau de correction des erreurs M, la limite est de 2 331 octets par code. Chaque caractère hors ASCII peut occuper plusieurs octets en UTF-8. Plus la valeur est courte, moins le code est dense. Avant d’imprimer tout le lot, testez quelques images à leur taille définitive avec le [Lecteur de QR code](/fr/tools/qr-code-reader/).
