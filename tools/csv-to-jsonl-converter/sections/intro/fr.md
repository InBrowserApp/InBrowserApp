## Convertir du CSV en JSON Lines

Collez une plage de tableur ou ouvrez un fichier CSV ou TSV en UTF-8. Vérifiez le séparateur détecté dans l’aperçu. Par défaut, la première ligne fournit les clés JSON. Chaque en-tête doit être unique et non vide. Si le fichier commence par des données, désactivez l’option de première ligne pour générer des clés comme `column1` et `column2`.

Chaque enregistrement devient un objet JSON distinct. Les lignes vides sont ignorées et les cellules vides restent des chaînes vides. Placez entre guillemets les champs contenant un séparateur ou un saut de ligne. Un saut de ligne dans un champ entre guillemets est échappé, par exemple en `\n`, afin de garder l’objet sur une ligne. La conversion s’effectue localement dans votre navigateur.

## Exemple avec un code produit

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Lorsque la détection des valeurs est activée, les quantités deviennent des nombres. Le zéro initial maintient chaque code produit sous forme de texte.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Désactivez la détection pour les numéros de compte et autres identifiants. Par défaut, chaque valeur est une chaîne. La détection reconnaît les nombres JSON et les littéraux minuscules `true`, `false` et `null`, même dans les champs CSV entre guillemets. Le convertisseur écrit directement les nombres, mais certains lecteurs arrondissent les grands entiers. Les dates, les virgules décimales et les valeurs entourées d’espaces restent du texte.

## Quand utiliser JSONL ou NDJSON

[JSON Lines](https://jsonlines.org/) et NDJSON séparent les enregistrements par un saut de ligne. Les imports par lot comme BigQuery peuvent lire un objet à la fois. Le fichier UTF-8 téléchargé ne contient pas de marque d’ordre des octets et se termine par un saut de ligne. La copie et le téléchargement comprennent tous les enregistrements, même si l’aperçu est abrégé.

Utilisez la [visionneuse JSONL](../jsonl-viewer/) pour examiner les enregistrements. Pour une API qui attend un seul tableau, choisissez [CSV vers JSON](../csv-to-json-converter/). Pour remettre les enregistrements dans un tableur, utilisez [JSONL vers CSV](../jsonl-to-csv-converter/).
