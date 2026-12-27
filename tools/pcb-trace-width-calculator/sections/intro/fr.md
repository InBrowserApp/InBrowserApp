## Choisir une largeur de piste PCB

Saisissez le courant continu, l’épaisseur de cuivre et l’élévation de température admissible. Comparez les couches externes et internes avant de router une alimentation. Pour vérifier une piste existante, choisissez **Calculer le courant** et indiquez sa largeur minimale en millimètres ou en mil. Un mil vaut 0,001 pouce, soit 0,0254 mm.

Soustrayez la température ambiante de la température cible de la piste. Pour une carte à 40 °C et une piste cible à 50 °C, saisissez 10 °C. Le poids du cuivre est exprimé en onces par pied carré. Les préréglages utilisent 35 µm par oz/ft². Choisissez une épaisseur personnalisée si le fabricant indique une autre épaisseur finie.

## Exemple pour une piste de 2 A

Avec 35 µm de cuivre et une élévation de 10 °C, l’estimation est de **0,78144 mm** sur une couche externe et **2,0329 mm** sur une couche interne. Le modèle suppose que les pistes de surface dissipent plus facilement la chaleur. Arrondissez à la grille de routage supérieure et vérifiez les sections les plus étroites dans la [visionneuse Gerber](../gerber-viewer/).

## Formule et limites

L’approximation usuelle IPC-2221 est `I = k × ΔT^0.44 × A^0.725`. Le courant I est en ampères, ΔT en degrés Celsius et la section de cuivre A en mils carrés. Le coefficient k vaut 0,048 pour les couches externes et 0,024 pour les couches internes. Pour obtenir la largeur, calculez la section puis divisez-la par l’épaisseur de cuivre en mil.

Le calculateur signale les extrapolations au-delà de 400 mil de largeur, 35 A à l’extérieur ou 17,5 A à l’intérieur, hors de 10–100 °C d’élévation ou de 0,5–3 oz/ft² de cuivre. Même dans ces limites, les plans voisins, la circulation d’air, les vias et la construction de la carte peuvent modifier la température. Vérifiez les conceptions critiques selon IPC-2152 et testez la carte réelle.

Cette estimation thermique ne définit pas de chute de tension admissible. Les pistes longues peuvent nécessiter plus de cuivre. Utilisez la [loi d’Ohm](../ohms-law-calculator/) pour vérifier la chute à partir d’une résistance connue.
