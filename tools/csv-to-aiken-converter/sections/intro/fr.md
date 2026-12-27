## Importer des questions de tableur dans Moodle

Le [format Aiken](https://docs.moodle.org/en/Aiken_format) convient aux questions à choix multiple avec une seule bonne réponse. Collez les cellules d’Excel ou Google Sheets avec l’en-tête, ou ouvrez un fichier CSV ou TSV en UTF-8. Les questions et les réponses restent dans ce navigateur.

1. Utilisez exactement l’en-tête `Question,A,B,C,Answer`. Gardez les premier et dernier libellés en anglais. Utilisez 2 à 26 colonnes de choix consécutives à partir de `A`.
2. Placez une question par ligne et la lettre correcte dans `Answer`. Laissez les choix inutilisés vides à droite, avant la réponse.
3. Vérifiez l’aperçu et téléchargez le fichier TXT. Dans la banque de questions Moodle, choisissez **Importer**, puis **Format Aiken**, envoyez le fichier et vérifiez les réponses avant le quiz.

## Comment une ligne devient une question

Avec l’en-tête ci-dessus, `Combien font 6 × 7 ?,42,36,,A` laisse C vide. Moodle associe la lettre à l’ordre du fichier, même si les choix sont mélangés ensuite.

```text
Combien font 6 × 7 ?
A) 42
B) 36
ANSWER: A
```

## Corriger les erreurs d’importation courantes

- Séparez les colonnes par des virgules, tabulations ou points-virgules. Dans un CSV, entourez de guillemets doubles une question contenant une virgule. Examinez les colonnes décalées avec l’[éditeur CSV](/fr/tools/csv-editor/).
- Gardez chaque question et chaque choix sur une seule ligne. Moodle interprète une ligne commençant par `A)` ou `B.` comme un choix et `ANSWER:` comme la réponse. Reformulez les questions qui commencent ainsi.
- La numérotation des enregistrements compte l’en-tête comme 1 et ignore les lignes vides. Corrigez l’enregistrement indiqué pour activer l’export. Utilisez GIFT ou Moodle XML pour plusieurs bonnes réponses ou des commentaires.

Pour des notes d’étude à deux colonnes, utilisez le [créateur de cartes mémoire](/fr/tools/flashcard-maker/) pour vous entraîner dans le navigateur.
