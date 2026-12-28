## Convertir des instructions INSERT en CSV

Collez une ou plusieurs instructions `INSERT INTO` ou ouvrez un fichier SQL UTF-8. La conversion se déroule dans le navigateur sans connexion à une base. L’aperçu se met à jour pendant la saisie. Copiez ou téléchargez le CSV complet pour examiner les données initiales dans un tableur.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

La liste de colonnes fournit l’en-tête. Sans elle, le CSV commence par la première ligne de données. Gardez cohérents la table, le schéma facultatif, l’ordre des colonnes et les guillemets des identifiants. Séparez les instructions par un point-virgule.

## Quel SQL utiliser ?

Utilisez `INSERT INTO … VALUES` simple avec nombres décimaux, booléens, `NULL` et chaînes entre apostrophes. Doublez une apostrophe dans une chaîne. Les virgules et retours à la ligne dans les chaînes restent dans le même champ. Les antislashs des chaînes ordinaires sont littéraux. Pour les chaînes d’échappement PostgreSQL, seuls les antislashs doublés et apostrophes échappées sont pris en charge. Utilisez des guillemets doubles ou accents graves pour les identifiants contenant des espaces.

Cet outil lit des lignes littérales. Il n’exécute pas de requêtes, n’évalue pas de fonctions, n’applique pas de valeurs par défaut et ne restaure pas de sauvegarde de base. Retirez d’abord les définitions de schéma et autres instructions. Pour une base SQLite réelle, ouvrez la [visionneuse SQLite](/fr/tools/sqlite-viewer/). Pour créer des instructions depuis des lignes de tableur, utilisez [CSV vers SQL INSERT](/fr/tools/csv-to-sql-insert-converter/).

## NULL, texte et formules de tableur

Par défaut, SQL `NULL` et une chaîne vide produisent tous deux un champ vide. L’option NULL écrit `NULL` pour les valeurs manquantes, ce qui ressemble alors à la chaîne littérale `'NULL'`. CSV ne conserve pas les types de base de données.

La protection ajoute une apostrophe au texte pouvant déclencher des formules. Désactivez-la uniquement pour une entrée fiable si vous avez besoin du texte d’origine. Importez les identifiants comme texte pour conserver les zéros initiaux et les longs nombres. L’[éditeur CSV](/fr/tools/csv-editor/) aide à examiner les champs exportés.
