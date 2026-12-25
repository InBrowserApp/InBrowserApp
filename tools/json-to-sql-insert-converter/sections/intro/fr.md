## Transformer une réponse d’API en lignes SQL

Collez un objet JSON ou un tableau d’objets, ou ouvrez un fichier UTF-8. Choisissez la base qui exécutera les instructions et saisissez le nom d’une table existante sans guillemets autour. Saisissez le schéma séparément si nécessaire. Vérifiez l’aperçu avant de copier ou télécharger le SQL. Le convertisseur fonctionne localement et ne se connecte jamais à votre base.

Par exemple, avec SQLite et la table `users`, cette entrée

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

produit

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Correspondance entre valeurs JSON et SQL

Chaque clé distincte de premier niveau devient un nom de colonne entre guillemets. Une clé absente et JSON `null` produisent tous deux SQL `NULL` : un champ absent ne déclenche donc pas la valeur par défaut de la colonne. Les chaînes vides restent vides. SQLite considère identiques les noms de colonnes ASCII ne différant que par la casse.

Les nombres sont émis tels qu’écrits. La base et le type de colonne déterminent la précision stockée. Conservez les identifiants comme `"0012"` sous forme de chaînes dans les colonnes texte. Les booléens deviennent `TRUE` ou `FALSE` dans PostgreSQL et `1` ou `0` dans SQLite.

Les objets et tableaux imbriqués restent ensemble sous forme de texte JSON. Pour répartir les propriétés imbriquées en colonnes, utilisez d’abord l’[outil d’aplatissement JSON](../json-flattener/). Pour les données de tableur, utilisez le [convertisseur CSV vers SQL](../csv-to-sql-insert-converter/).

La sortie utilise des lots de 500 lignes maximum. Vérifiez types de colonnes, contraintes et autorisations avant exécution. Répéter une insertion peut dupliquer les données ou violer une contrainte d’unicité.
