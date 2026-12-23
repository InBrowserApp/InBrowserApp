## Convertir des enregistrements XML en lignes de tableur

Collez du XML ou ouvrez un fichier UTF-8. Le convertisseur suggère un élément répété. Vérifiez son chemin et le nombre de correspondances, puis choisissez une virgule, un point-virgule ou une tabulation et téléchargez le résultat. Le traitement reste dans votre navigateur.

Par exemple, avec deux éléments `<item>` dans `<catalog>`, sélectionnez `/catalog/item` pour obtenir deux lignes. Une entrée comme `<item id="007"><name>Tea</name></item>` produit `item/@id` et `item/name` avec les valeurs `007` et `Tea`. Importez la colonne d’identifiants comme texte dans votre tableur pour conserver les zéros initiaux.

## Comment les champs XML imbriqués sont-ils traités ?

- Les noms d’éléments forment des chemins séparés par `/`. Les attributs commencent par `@`. Les préfixes d’espace de noms restent dans les noms. Les déclarations d’espace de noms sont omises.
- Les champs répétés utilisent des colonnes distinctes comme `item/tag` et `item/tag[2]`. Les valeurs manquantes et les champs vides apparaissent comme des cellules vides. Les colonnes suivent l’ordre de première apparition des champs.
- Choisir un élément de ligne plus profond exclut ses ancêtres et ses frères. Par exemple, `/catalog/item/tag` donne une ligne par balise, sans l’identifiant de l’élément.

## Que vérifier avant d’ouvrir le CSV ?

Les champs contenant des séparateurs, guillemets ou sauts de ligne sont automatiquement mis entre guillemets. Pour les valeurs pouvant être exécutées comme formules de tableur, le convertisseur propose un préfixe apostrophe activé par défaut. Laissez-le activé pour les données inconnues.

Le CSV convient surtout aux enregistrements réguliers. Il ne peut pas conserver l’ordre du texte mélangé à des éléments enfants ni distinguer les valeurs manquantes des valeurs vides. Pour les données hiérarchiques, essayez le [convertisseur XML en JSON](/fr/tools/xml-to-json-converter/). Pour modifier le tableau obtenu, ouvrez l’[éditeur CSV](/fr/tools/csv-editor/).
