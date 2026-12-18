## Transformer des cellules de tableur en tableau HTML

Copiez une plage depuis Excel ou Google Sheets et collez-la ici. Vous pouvez aussi ouvrir un fichier CSV ou TSV UTF-8. Les cellules de tableur utilisent généralement des tabulations. Si l’aperçu coupe une valeur au mauvais endroit, choisissez manuellement un délimiteur. Les virgules, tabulations, points-virgules et barres verticales sont acceptés.

Par exemple, l’enregistrement CSV `001,"Tea, green",4` comporte trois champs. Les guillemets conservent la virgule dans le deuxième champ. Les zéros initiaux de `001` restent intacts. Utilisez deux guillemets doubles pour un guillemet littéral dans un champ entre guillemets. Les lignes vides sont ignorées, mais les cellules vides comptent. Chaque enregistrement doit avoir le même nombre de champs. Pour corriger un champ manquant, utilisez l’[éditeur CSV](/fr/tools/csv-editor/).

## Créer des en-têtes explicites

Utilisez la première ligne pour les noms de colonnes et la première colonne pour les étiquettes de lignes lorsqu’elles identifient le reste de chaque ligne. Le convertisseur ajoute `scope="col"` ou `scope="row"` aux cellules `<th>` correspondantes. Un court `<caption>` peut identifier le tableau pour les utilisateurs de lecteurs d’écran, par exemple « Prix du café en euros ». Consultez le [guide W3C des tableaux à deux en-têtes](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Copier le code ou enregistrer une page

**Copier le HTML** copie uniquement le tableau pour un site ou un CMS. **Télécharger le HTML** enregistre une page UTF-8 complète. L’aperçu utilise les styles du site. Le tableau généré n’a pas de style intégré et peut donc hériter du CSS de votre page. Les sauts de ligne entre guillemets deviennent `<br>` et le texte tel que `<b>` est échappé plutôt qu’interprété comme balisage.

La conversion s’effectue dans votre navigateur. La limite est de 64 Kio, 2 000 cellules et 50 colonnes. Pour un README GitHub, essayez l’[éditeur de tableaux Markdown](/fr/tools/markdown-table-editor/).
