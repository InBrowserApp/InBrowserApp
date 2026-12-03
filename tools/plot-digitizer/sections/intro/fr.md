## Comment extraire les données de l’image d’un graphique

Utilisez cet outil de numérisation lorsqu’un article scientifique contient un graphique X–Y et que les données d’origine sont indisponibles. Relevez les points d’une courbe ou d’un nuage de points pour obtenir des coordonnées X et Y estimées. Vous pourrez ainsi reproduire la figure, comparer des résultats ou vérifier un modèle.

1. Ouvrez une image ou une capture d’un seul graphique dont les axes sont lisibles. Si la figure se trouve dans un PDF, prenez une capture qui inclut les deux axes.
2. Choisissez une échelle linéaire ou logarithmique pour chaque axe. Marquez X1 et X2 sur l’axe horizontal, puis Y1 et Y2 sur l’axe vertical. Saisissez la valeur inscrite à chaque graduation. Choisissez des graduations bien espacées pour gagner en précision.
3. Sélectionnez **Commencer le relevé**. Cliquez au centre d’un marqueur ou suivez la courbe aux intervalles souhaités. Agrandissez les zones denses et supprimez du tableau les points mal placés.
4. Sélectionnez **Télécharger le CSV**. Le fichier contient les colonnes `x` et `y` dans l’ordre du relevé. Lorsque vous réutilisez les données, notez les unités des axes et la figure source.

## Comment reconnaître un axe logarithmique

Des valeurs telles que 0, 10, 20 et 30 à intervalles égaux indiquent une échelle linéaire. Des intervalles égaux entre 1, 10, 100 et 1000 indiquent une échelle logarithmique. Pour étalonner l’axe, saisissez les valeurs qui y figurent, par exemple 100. À mi-chemin entre 10 et 100, un point vaut environ 31,6 sur une échelle logarithmique. Vous pouvez combiner les échelles, par exemple un axe X linéaire et un axe Y logarithmique.

## De quoi dépend la précision des points numérisés ?

Utilisez une image nette et placez les marqueurs d’étalonnage au centre de graduations bien espacées. Après l’étalonnage, relevez une intersection du quadrillage dont vous connaissez les coordonnées pour les vérifier, puis supprimez ce point avant l’export. Si des courbes ou des marqueurs se chevauchent, exportez un CSV par série. Les valeurs données sont des estimations de ce qui est visible. Leur proximité avec les mesures d’origine dépend de la résolution de l’image, de l’épaisseur du trait et de la précision de vos clics.
