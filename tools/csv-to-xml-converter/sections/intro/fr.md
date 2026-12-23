## Comment convertir du CSV en XML

Collez une plage de tableur ou ouvrez un fichier CSV ou TSV UTF-8. Vérifiez le séparateur détecté dans l’aperçu. Gardez l’option d’en-tête activée si la première ligne contient les noms des colonnes. Sinon, la première ligne devient une ligne de données et les colonnes sont nommées `column1`, `column2`, etc.

L’élément racine englobe le document. Chaque ligne de données devient un élément enfant. Pour un catalogue de produits, remplacez `rows` par `catalog` et `row` par `product`. Avec l’en-tête `sku,title`, l’enregistrement `001,"Tea & coffee, 2 kg"` produit ce XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Que se passe-t-il avec des noms de colonnes inhabituels ?

Les en-têtes uniques comme `sku` deviennent des noms d’éléments. Si un en-tête est vide, répété ou ne respecte pas les règles de nommage prises en charge, chaque valeur utilise un élément field, par exemple `<field name="Unit price">12.50</field>`. Cela conserve l’orthographe et l’ordre des colonnes. Renommez les en-têtes dans l’[éditeur CSV](/fr/tools/csv-editor/) si votre outil d’import exige des balises précises.

## Préparer une importation

Les valeurs restent du texte. Les cellules vides produisent des éléments vides. Mettez entre guillemets les champs contenant le séparateur ou des sauts de ligne et doublez leurs guillemets internes. Les lignes vides sont ignorées. Chaque enregistrement doit avoir le même nombre de champs.

La conversion s’effectue localement. L’entrée est limitée à 256 Kio, 100 colonnes et 50 000 cellules. La sortie XML est limitée à 2 Mio. Pour un schéma requis, vérifiez le résultat avec le [validateur de schéma XML](/fr/tools/xml-schema-validator/). Pour extraire des lignes d’un document existant, utilisez [XML vers CSV](/fr/tools/xml-to-csv-converter/).
