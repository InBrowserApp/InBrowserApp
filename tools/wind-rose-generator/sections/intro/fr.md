## Comment créer une rose des vents à partir d’un tableur ?

Collez un relevé par ligne, avec la direction du vent puis sa vitesse. La ligne `270;4` indique un vent venant de l’ouest (W) à une vitesse de 4 dans l’unité choisie. Le nord correspond à 0° ou 360°. Si vos données indiquent la direction vers laquelle souffle le vent, ajoutez 180°, puis retranchez 360° si le résultat atteint ou dépasse 360°.

Choisissez l’unité de vos relevés et saisissez les seuils dans cette même unité. Changer le libellé ne convertit pas les valeurs. Pour que les pourcentages représentent des durées, utilisez des observations à intervalles réguliers. Chaque ligne a le même poids, ce qui donne davantage d’importance aux périodes où les relevés sont plus fréquents.

## Comment lire les directions et les classes de vitesse ?

Chaque branche pointe dans la direction d’où venait le vent. Sa longueur indique la fréquence des vents de ce secteur. Les segments colorés répartissent cette longueur par classe de vitesse, les vitesses les plus faibles étant près du centre. L’espacement des cercles permet de lire les pourcentages.

Avec huit secteurs, le nord couvre les directions de 337,5° à 360° et de 0° à 22,5° exclu. À 22,5° exactement, le vent est classé au nord-est (NE). Avec seize secteurs de 22,5° chacun, la première limite dans le sens horaire à partir du nord se situe à 11,25°.

## Quel est l’effet des calmes sur les pourcentages ?

Dans l’exemple, les vitesses inférieures à 1 m/s sont comptées comme des calmes. La première classe commence à 1 m/s, la deuxième à 3 m/s et la troisième à 6 m/s. Ces seuils sont réglables. Une vitesse égale à un seuil appartient à la classe qui commence à ce seuil. Si le seuil de calme vaut zéro, seule une vitesse nulle est comptée comme un calme. Saisissez `;0` pour un calme sans direction.

Avec huit secteurs, cinq des 20 relevés indiquent un vent d’ouest. La branche ouest atteint donc 25 %. Les deux calmes représentent 10 % et l’ensemble des branches les 90 % restants. Téléchargez le CSV pour vérifier les effectifs par classe de vitesse et la fréquence de chaque direction.
