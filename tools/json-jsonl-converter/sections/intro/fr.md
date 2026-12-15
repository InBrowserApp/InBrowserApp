## Convertir un tableau JSON en JSON Lines

Choisissez **JSON → JSONL** et collez un tableau JSON. Sélectionnez **Convertir en JSONL** pour placer chaque élément sur une ligne distincte. La conversion démarre dès que vous ouvrez un fichier encodé en UTF-8 ou chargez l’exemple. Si le fichier porte l’extension `.jsonl` ou `.ndjson`, le convertisseur sélectionne automatiquement le sens inverse.

Par exemple, une API peut renvoyer deux événements dans un même tableau.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

Le fichier JSONL contient deux enregistrements, sans crochets autour de l’ensemble ni virgule entre les lignes.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Convertir du JSONL ou du NDJSON en tableau JSON

Choisissez **JSONL → JSON** pour regrouper des entrées de journal ou des enregistrements exportés dans un seul tableau. Chaque ligne non vide doit contenir une seule valeur JSON complète. Un enregistrement peut être un objet, une chaîne de caractères, un nombre, un booléen, `null` ou un tableau. Un tableau imbriqué reste un seul élément.

Le convertisseur ignore les lignes vides. Si un enregistrement est incomplet, il indique son numéro de ligne dans le fichier d’origine. Corrigez la ligne et relancez la conversion ou ouvrez l’outil [Visionneuse et validateur JSONL](/fr/tools/jsonl-viewer/) pour examiner chaque enregistrement.

## Que conserve le convertisseur ?

Le convertisseur préserve l’ordre des enregistrements, tous les chiffres des identifiants numériques comme `9007199254740993` et les espaces dans les chaînes. Dans une chaîne, écrivez les sauts de ligne sous la forme `\n` pour que l’enregistrement tienne sur une seule ligne. Un objet JSON isolé donne une ligne. En reconvertissant cette ligne en JSON, vous obtenez un tableau contenant cet objet. Un tableau vide donne un fichier JSONL vide.

Les fichiers restent dans votre navigateur. Même si l’aperçu est tronqué, vous pouvez copier ou télécharger le résultat complet. Pour obtenir une feuille de calcul avec une ligne par objet, utilisez le [Convertisseur JSONL en CSV](/fr/tools/jsonl-to-csv-converter/).
