## Transformer un tableau JSON en tableau HTML

Collez un tableau d’objets ou ouvrez un fichier JSON en UTF-8. Chaque objet devient une ligne et chaque champ un en-tête de colonne. Si une réponse d’API contient la liste dans un champ comme `data`, utilisez le [formateur JSON](../json-formatter/) pour trouver et copier uniquement le tableau.

Par exemple, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` donne deux lignes et trois colonnes. Le score de Maya reste `0`. Le score manquant de Leo laisse une cellule vide. Un `null` explicite apparaît comme du texte. Les identifiants numériques longs conservent tous leurs chiffres.

## Comment les champs imbriqués deviennent des colonnes

Lorsque le développement est activé, `{"contact":{"city":"Oslo"}}` crée une colonne nommée `contact.city`. Un point littéral dans un nom de champ reçoit une barre oblique inverse pour distinguer les deux chemins. Désactivez le développement pour conserver chaque objet imbriqué en JSON compact. Les tableaux restent toujours dans une seule cellule.

## Copier le tableau ou télécharger une page

Vérifiez l’aperçu, puis copiez le fragment `<table>` dans le code source HTML d’un rapport ou d’un billet de blog. Les en-têtes de colonnes utilisent `<th scope="col">` afin que les lecteurs d’écran puissent les associer aux cellules de données. Le convertisseur écrit `A&B` sous la forme `A&amp;B`, traite les balises comme du texte et transforme les sauts de ligne en `<br>`. Le CSS de votre site détermine l’apparence.

Téléchargez le fichier HTML autonome pour l’ouvrir directement dans un navigateur. Pour un fichier README, utilisez [JSON vers tableau Markdown](../json-to-markdown-table-converter/). Pour des cellules de feuille de calcul, utilisez [CSV vers tableau HTML](../csv-to-html-table-converter/).

La conversion s’effectue localement. Les limites sont de 64 Kio de données UTF-8 en entrée, 50 colonnes et 2 000 cellules de données, cellules vides comprises.
