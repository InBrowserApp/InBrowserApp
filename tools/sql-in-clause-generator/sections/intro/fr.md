## Transformer une colonne en filtre SQL

Copiez une colonne sans en-tête et collez une valeur par ligne. Choisissez **IN** pour les correspondances ou **NOT IN** pour les exclure. Copiez le fragment après le nom de colonne dans votre requête. Le générateur fonctionne localement sans connexion à une base.

Ces trois codes donnent la requête illustrée en mode texte.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

L’apostrophe est doublée dans le littéral SQL. La virgule reste dans le dernier code. Si les valeurs sont sur une ligne séparée par des virgules, utilisez d’abord le [convertisseur de listes](/fr/tools/comma-separated-list-converter/) pour placer chaque élément sur une ligne.

## Quand utiliser des entiers ?

Gardez **Texte** pour les codes postaux, numéros de compte avec zéros initiaux et noms. Saisissez les valeurs brutes sans guillemets SQL. Le mode entier accepte les entiers avec signe facultatif et supprime les zéros initiaux. Il conserve tous les chiffres des grands identifiants, mais la colonne doit accepter leur plage.

Les lignes vides sont ignorées. Désactivez la suppression des espaces si ceux-ci comptent. La suppression des doublons garde la première occurrence après formatage. Pour les longues listes, placez chaque valeur SQL sur une ligne et utilisez le [formateur SQL](/fr/tools/sql-formatter-and-linter/) pour le reste de la requête.

## Comment sont traités NULL et les antislashs ?

En mode texte, NULL devient la chaîne `'NULL'`. Une valeur nulle en base nécessite `IS NULL`. Pour inclure les lignes sans code tout en excluant certaines valeurs, utilisez par exemple `code NOT IN ('A', 'B') OR code IS NULL`.

Utilisez SQLite ou PostgreSQL avec `standard_conforming_strings` activé. Les antislashs restent littéraux. D’autres paramètres et bases peuvent les interpréter différemment. Dans une application, liez les valeurs comme paramètres de requête. Pour de grands ensembles, envisagez une table intermédiaire et une jointure.
