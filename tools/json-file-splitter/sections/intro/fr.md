## Diviser un fichier JSON en fichiers plus petits

Choisissez **Nombre d’enregistrements** pour les imports par lots ou **Taille des fichiers** pour les limites de téléversement. Sélectionnez le fichier, définissez la limite et téléchargez le ZIP. Extrayez-le et importez les parties numérotées dans l’ordre. Le traitement reste dans votre navigateur. Chaque partie est valide séparément.

Un fichier JSON doit contenir un tableau à la racine. Avec deux enregistrements par fichier, `[1, 2, 3]` devient `[1,2]` et `[3]`. Pour 2 500 enregistrements et une limite de 1 000, les trois fichiers contiennent **1 000**, **1 000** et **500** enregistrements. Les tableaux et objets imbriqués restent avec leur enregistrement parent. Les grands identifiants comme `9007199254740993` conservent tous leurs chiffres.

## Tableaux JSON et JSON Lines

Utilisez l’extension `.json` pour un tableau. Pour `.jsonl` ou `.ndjson`, placez une valeur JSON complète par ligne. Les lignes vides sont ignorées. Chaque sortie conserve le format d’entrée. Pour changer d’abord de format, utilisez le [convertisseur JSON et JSONL](/fr/tools/json-jsonl-converter/).

## Fonctionnement de la limite de taille

Un Ko vaut 1 000 octets et un Mo vaut 1 000 000 d’octets. La limite comprend les crochets et virgules du tableau ou le saut de ligne après chaque enregistrement JSON Lines. Elle s’applique à chaque fichier extrait. Un caractère peut occuper plusieurs octets UTF-8. Si un seul enregistrement ne tient pas, augmentez la limite.

Utilisez un fichier UTF-8 de **100 Mio** maximum. Un ZIP peut contenir jusqu’à **2 000 fichiers**. Pour davantage de parties, augmentez le nombre d’enregistrements ou la taille par fichier. Pour réunir les tableaux, utilisez [Fusionner des fichiers JSON](/fr/tools/merge-json-files/) dans les limites de fichiers et de taille de cet outil.
