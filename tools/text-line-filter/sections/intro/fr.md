## Conserver ou supprimer les lignes contenant un texte

Collez un journal, une colonne de numéros de commande ou une liste de chemins. Saisissez le texte recherché et choisissez **Conserver** pour extraire les lignes correspondantes ou **Supprimer** pour les exclure. Le texte original reste intact. Copiez le résultat ou enregistrez-le dans un fichier texte UTF-8.

Par exemple, recherchez `error` dans ces trois lignes.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

La recherche par défaut conserve les deux dernières lignes, car `error` apparaît aussi dans `errors`. Recherchez `ERROR` en activant **Respecter la casse** pour ne conserver que le délai dépassé.

## Rechercher au début ou à la fin d’une ligne

Choisissez **Supprimer**, **Commence par** et `#` pour supprimer les lignes de commentaires. Un espace avant `#` empêche la correspondance. Choisissez **Conserver**, **Se termine par** et `.pdf` pour conserver les chemins PDF. Le point est littéral et un espace après l’extension compte.

Le filtre conserve l’ordre, les espaces et les doublons des lignes sélectionnées. Les lignes vides comptent, mais un saut de ligne final n’ajoute pas de ligne. Pour supprimer les doublons ou trier le résultat, utilisez [Tri des lignes de texte](/fr/tools/text-line-sorter/).
