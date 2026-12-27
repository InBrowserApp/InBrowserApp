## Changer la vitesse d’obturation sans assombrir une photo

Partez d’une photo dont le rendu vous convient. À f/8, 1/125 s et 100 ISO, un coureur peut être flou. Choisissez l’ISO comme valeur à calculer, conservez f/8 et réglez la nouvelle vitesse sur 1/500 s. La pose plus courte laisse entrer quatre fois moins de lumière. Passer à 400 ISO rétablit une luminosité similaire, mais peut rendre le bruit plus visible.

Vous pouvez aussi garder 100 ISO et ouvrir l’objectif à f/4. Quatre fois plus de lumière entre par seconde et la profondeur de champ diminue. Essayez le [simulateur de profondeur de champ](../depth-of-field-simulator/) pour voir quelle partie de la scène reste nette.

## Calcul de l’exposition équivalente

Pour une scène stable, le calculateur maintient `t × ISO / N²` constant. Ici, `t` est le temps d’obturation en secondes et `N` le nombre d’ouverture. L’ISO modifie la façon dont l’appareil restitue la lumière captée. Il n’augmente pas la lumière reçue par le capteur.

La valeur d’exposition de référence normalisée à 100 ISO est `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Un écart d’un stop double ou divise par deux la luminosité.

## Pourquoi le réglage le plus proche diffère-t-il ?

Les molettes affichent des valeurs arrondies comme f/5,6. Le calculateur utilise les nombres affichés, puis choisit le réglage courant le plus proche en comparant les stops. Un écart positif indique une photo plus claire et un écart négatif une photo plus sombre. Votre appareil et votre objectif peuvent offrir une plage plus réduite.

Gardez l’éclairage et les filtres inchangés. Pour une pose longue avec un nouveau filtre à densité neutre, utilisez le [calculateur de filtre ND](../nd-filter-calculator/).
