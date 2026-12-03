## Tracer un graphique à barres d’erreur à partir de mesures

Collez un tableau depuis un tableur ou ouvrez un fichier CSV ou TSV pour tracer vos mesures avec des barres d’erreur. À partir de mesures répétées, calculez la moyenne de chaque groupe et la variabilité de ses mesures. Vous pouvez aussi fournir les valeurs centrales et les écarts que vous avez déjà calculés. Chaque point représente la valeur centrale mesurée ou calculée. La ligne à deux extrémités marquées représente l’intervalle d’erreur.

## Préparer les données

### Mesures répétées

Sélectionnez **Mesures répétées** et utilisez deux colonnes. La première contient le nom du groupe ou une valeur numérique de X, la deuxième contient une mesure. Pour tracer trois mesures du groupe A, saisissez un en-tête comme `Group,Measurement`, puis `A,8`, `A,10` et `A,12` sur des lignes distinctes. Ces mesures donnent une moyenne de 10 et un écart-type de l’échantillon de 2.

### Valeurs avec des incertitudes déjà calculées

Sélectionnez **Valeurs et incertitudes** si vous connaissez déjà la valeur centrale et la taille des barres d’erreur. Avec `A,10,2`, le point est placé à 10 et la barre s’étend de 8 à 12. Avec quatre colonnes, `A,10,1,3` donne une barre dont les extrémités sont à 9 et 13. Saisissez les écarts par rapport à la valeur centrale, dans la même unité que la mesure. Cochez **La première ligne contient les noms des colonnes** pour exclure cette ligne des données tracées.

## Choisir ce que représentent les barres d’erreur

Pour les mesures répétées, l’**Écart-type de l’échantillon (SD)** décrit la dispersion des mesures autour de leur moyenne. L’**Erreur standard de la moyenne (SEM)** estime la précision de cette moyenne lorsque les mesures sont indépendantes. L’outil calcule la SEM en divisant l’écart-type de l’échantillon par la racine carrée du nombre de mesures. Si un groupe ne contient qu’une mesure, le graphique affiche le point sans barre d’erreur.

Si vous fournissez vous-même les écarts, utilisez **Libellé des barres d’erreur** pour indiquer ce qu’ils représentent dans votre analyse, par exemple un écart-type ou un intervalle de confiance à 95 %. Précisez la définition des barres d’erreur et la taille de l’échantillon dans le rapport pour aider à interpréter les intervalles.

## Régler les axes et exporter le graphique

Utilisez **Catégories** pour des groupes tels que les témoins ou les traitements. Sélectionnez **Valeurs numériques** pour positionner des temps de mesure, des doses ou d’autres nombres sur l’axe X en respectant leurs écarts réels. Renseignez le libellé et l’unité de chaque axe avant l’exportation. Par exemple, saisissez Temps et min pour afficher Temps (min) sur l’axe X.

Sélectionnez **Télécharger le PNG** pour insérer le graphique dans un rapport ou une présentation, ou **Télécharger le SVG** pour garder les points, les axes et le texte modifiables. L’importation, les calculs et l’exportation se font dans votre navigateur.
