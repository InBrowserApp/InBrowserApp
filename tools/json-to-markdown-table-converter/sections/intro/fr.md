## Transformer un tableau JSON en tableau Markdown

Collez un tableau d’objets ou ouvrez un fichier JSON UTF-8. Chaque objet devient une ligne. Les champs apparaissant plus tard dans le tableau obtiennent aussi des colonnes. Vérifiez l’aperçu, puis copiez le Markdown dans un README, une issue ou une pull request GitHub. Vous pouvez aussi télécharger un fichier `.md`.

Par exemple, `[{"name":"Maya","score":0},{"name":"Leo"}]` crée deux lignes avec les colonnes `name` et `score`. Le score de Maya est `0`. La cellule de Leo est vide car le champ manque. Un `null` explicite apparaît sous forme de texte `null`. Les grands identifiants numériques conservent leurs chiffres.

## Champs imbriqués et tableaux

Avec le développement activé, `{"contact":{"city":"Oslo"}}` crée une colonne nommée `contact.city`. Un point dans une clé littérale est marqué par une barre oblique inverse pour le distinguer d’un chemin imbriqué. Désactivez le développement pour conserver l’objet en JSON compact. Les tableaux restent toujours dans une seule cellule.

Si la réponse contient les enregistrements dans un champ comme `data`, copiez uniquement ce tableau. Utilisez d’abord le [formateur JSON](/fr/tools/json-formatter/) pour examiner la structure.

## Que deviennent les caractères Markdown ?

Le convertisseur échappe les barres verticales et caractères de mise en forme afin qu’une valeur comme `A|B` reste dans une cellule. Les sauts de ligne des chaînes deviennent `<br>`. L’aperçu montre les données. Les détails de rendu comme les liens automatiques dépendent de la destination. Utilisez l’[éditeur de tableaux Markdown](/fr/tools/markdown-table-editor/) pour modifier l’alignement ou les cellules.

Le traitement reste dans votre navigateur. L’entrée est limitée à 64 Kio, 50 colonnes et 2 000 cellules de données, y compris les cellules vides.
