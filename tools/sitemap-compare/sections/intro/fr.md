## Vérifier les changements dans votre sitemap

Comparez deux sitemaps XML avant et après une refonte, une migration de CMS ou un changement de générateur de sitemap. Repérez les nouvelles URL, les pages qui ne sont plus répertoriées et les adresses qui apparaissent plusieurs fois dans l’un des fichiers. La comparaison s’effectue dans votre navigateur à partir des fichiers ou du XML que vous fournissez.

## Comparer les versions avant et après

Dans **Avant**, collez le XML d’origine ou sélectionnez **Ouvrir un fichier XML**. Ajoutez la nouvelle version dans **Après**, puis sélectionnez **Comparer les sitemaps**. Avec **Charger un exemple**, vous pourrez examiner le cas d’une catégorie ajoutée, d’une ancienne page supprimée et d’une URL répertoriée deux fois.

Pour un site volumineux, comparez deux index de sitemaps afin de voir les changements dans la liste des URL de sitemaps qu’ils référencent. Pour vérifier les pages une par une, ouvrez dans chaque version le sitemap qui les répertorie, puis comparez ces deux sitemaps.

## Interpréter les différences entre URL

**Ajoutées** et **Supprimées** affichent les URL propres à l’une des versions. **Dans les deux** affiche les URL présentes dans les deux. **Doublons** indique le nombre d’occurrences dans chaque fichier. Une URL peut donc figurer dans ce groupe et dans un autre. Filtrez sur une partie d’URL et sélectionnez **Copier les URL** pour récupérer la liste filtrée dans un tableau ou une liste de vérification de la migration.

La comparaison lit les valeurs des balises `<loc>` et compare leur texte intégral après avoir supprimé les espaces au début et à la fin. Si l’hôte, la chaîne de requête ou la présence d’une barre oblique finale change, les URL sont considérées comme différentes. Les changements apportés à `lastmod` ou à d’autres champs n’affectent pas les groupes d’URL. Si une URL manque dans le nouveau sitemap, vérifiez si son absence est voulue, puis contrôlez le fonctionnement de la page publiée séparément.
