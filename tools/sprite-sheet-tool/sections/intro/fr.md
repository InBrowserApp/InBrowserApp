## Regrouper des sprites PNG dans un atlas de textures

Ouvrez **Regrouper les sprites** et ajoutez des images PNG statiques individuelles. Les sprites peuvent être de tailles différentes. L’outil les place les uns près des autres en conservant leurs dimensions en pixels, leur transparence et leur orientation. Réglez **Espacement des sprites (px)** pour laisser de l’espace entre les sprites voisins, puis vérifiez l’aperçu et les dimensions de l’atlas.

## Découper une feuille de sprites par grille ou par coordonnées

Ouvrez **Découper la feuille** et choisissez un atlas PNG. Si les cellules ont toutes la même taille, utilisez **Grille** et indiquez le nombre de lignes et de colonnes. Tenez compte de l’espacement des cellules et de la marge extérieure déjà présents dans l’image. Vérifiez les contours affichés avant d’enregistrer. Pour une disposition irrégulière, passez à **JSON de l’atlas** et fournissez les coordonnées correspondantes, par exemple avec un fichier créé par cet outil. Le format JSON Hash pris en charge décrit des sprites sans rotation ni rognage.

## Enregistrer l’atlas ou les PNG extraits

Utilisez **Télécharger l’atlas en ZIP** pour obtenir l’atlas PNG et son fichier JSON ensemble. Le JSON contient les coordonnées et dimensions en pixels dont un moteur de jeu compatible a besoin pour retrouver chaque sprite par son nom. **Télécharger les sprites en ZIP** enregistre un PNG par zone, nommé d’après le JSON ou l’ordre de lecture de la grille. Ces outils traitent les feuilles de sprites statiques dans votre navigateur.
