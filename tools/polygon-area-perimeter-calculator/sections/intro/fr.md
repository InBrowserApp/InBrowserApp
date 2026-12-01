## Calculer une aire et un périmètre à partir de coordonnées

Ouvrez un fichier GeoJSON, collez son contenu ou saisissez une paire de latitude et longitude par ligne en degrés décimaux. Dans une liste, saisissez d’abord la latitude, par exemple `51.503, -0.127`. En GeoJSON, l’ordre est longitude, latitude. Sélectionnez **Calculer** pour obtenir les deux mesures. Une liste de coordonnées est fermée automatiquement en reliant le dernier point au premier.

## Comment sont pris en compte les trous et les polygones multiples

Les côtés suivent les trajets géodésiques les plus courts sur l’ellipsoïde WGS 84. Les valeurs d’altitude sont ignorées. Utilisez des anneaux sans auto-intersection et placez les éventuels trous à l’intérieur de la limite extérieure. L’aire d’un polygone correspond à la plus petite des deux surfaces délimitées par l’anneau extérieur, après déduction de l’aire des trous. Le périmètre comprend la limite extérieure et les contours des trous. Lorsqu’il y a plusieurs polygones, l’outil additionne leurs mesures. Les zones de recouvrement sont comptées pour chaque polygone qui les contient.

## Visualiser le polygone et choisir les unités

La carte relie les sommets fournis pour afficher un aperçu approximatif, y compris des contours qui traversent l’antiméridien à 180° de longitude. Les mesures utilisent les coordonnées d’origine. Choisissez les mètres carrés, kilomètres carrés, hectares ou acres pour l’aire, et les mètres, kilomètres, pieds ou miles pour le périmètre. Les fichiers et coordonnées restent dans votre navigateur.
