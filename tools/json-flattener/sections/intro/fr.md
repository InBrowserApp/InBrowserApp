## Aplatir le JSON en chemins de clés

Collez une réponse d’API ou ouvrez un fichier UTF-8. **Aplatir** transforme les champs imbriqués en un seul objet JSON. Par exemple, `{"user":{"name":"Maya"},"tags":["web","app"]}` devient `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Cela facilite la comparaison des champs entre réponses ou la modification des clés de traduction. Pour placer les enregistrements dans des colonnes de tableur, utilisez le [convertisseur JSON vers CSV](/fr/tools/json-to-csv-converter/).

## Restaurer objets et tableaux

Choisissez **Reconstruire** pour recréer du JSON imbriqué à partir d’un objet plat, ou utilisez le résultat comme entrée pour inverser la conversion. Un point sépare les clés d’objet. Les indices de tableau commencent à zéro et sont entre crochets. Un tableau racine utilise des chemins comme `[0].name`. Le chemin `items.0` désigne une clé d’objet nommée `0`, tandis que `items[0]` désigne un élément de tableau.

Utilisez une clé entre guillemets et crochets pour un point ou crochet littéral ou un nom vide. Par exemple, `["a.b"]` représente une seule clé. En JSON, les guillemets doivent être échappés, comme dans `{"[\"a.b\"]":1}`. L’outil conserve les grands nombres, les valeurs nulles, les objets et tableaux vides. Un tableau racine vide reste `[]`.

## Pourquoi une conversion peut-elle échouer ?

Chaque valeur plate doit être un scalaire, un objet vide ou un tableau vide. Les clés en double, indices manquants et conflits tels que `a` avec `a.b` sont refusés pour éviter la perte de données. Utilisez le [formateur JSON](/fr/tools/json-formatter/) pour examiner l’entrée. Le traitement reste dans le navigateur. L’entrée et la sortie sont limitées chacune à 1 Mio, avec 64 niveaux et 50 000 nœuds maximum.
