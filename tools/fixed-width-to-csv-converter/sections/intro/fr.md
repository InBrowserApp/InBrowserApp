## Découper un relevé à largeur fixe en colonnes

Un fichier à largeur fixe stocke chaque champ à une position connue. Un nom peut contenir des espaces et une valeur manquante occuper toute une colonne de remplissage. Utilisez les largeurs du format d’enregistrement pour découper chaque ligne sans deviner la fin des valeurs.

Collez les enregistrements ou ouvrez un fichier UTF-8. Saisissez les largeurs en caractères, remplissage compris. Avec `4,12,*`, le premier champ occupe les caractères 1 à 4, le deuxième 5 à 16 et le dernier tout ce qui suit la position 17 incluse.

## Exemple avec une virgule dans un nom

Après suppression des espaces autour des champs, le CSV se présente ainsi.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Le convertisseur place entre guillemets les champs contenant des virgules et double les guillemets internes. Désactivez la suppression des espaces pour conserver le remplissage. Les lignes vides sont ignorées. Les lignes courtes gardent le texte disponible et les champs manquants restent vides. Si un enregistrement est trop long, ajustez les largeurs ou ajoutez une colonne joker finale avant l’export.

## Vérifier la structure du fichier

Les largeurs comptent les points de code Unicode. Un caractère large peut occuper deux positions à l’écran et un accent combiné peut utiliser un point de code supplémentaire. Les formats fondés sur les octets peuvent donner d’autres limites. Pour un ancien encodage, utilisez d’abord le [convertisseur d’encodage](/fr/tools/text-encoding-converter/). Pour les données séparées par tabulations, utilisez le [convertisseur de séparateur CSV](/fr/tools/csv-delimiter-converter/).

La conversion est locale. Les tableurs peuvent supprimer les zéros initiaux ou exécuter des formules. Importez les identifiants et champs non fiables comme texte. Utilisez l’[éditeur CSV](/fr/tools/csv-editor/) pour examiner les enregistrements convertis.
