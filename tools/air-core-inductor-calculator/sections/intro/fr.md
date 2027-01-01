## Comment mesurer une bobine à air

Utilisez une bobine cylindrique sans noyau magnétique, avec une seule couche de spires régulièrement espacées. Mesurez le diamètre moyen **D** entre les centres du fil sur deux côtés opposés. Un fil de 1 mm de diamètre, isolant compris, enroulé au plus près d’un mandrin de 24,4 mm donne un diamètre moyen de **25,4 mm**. La longueur du bobinage **ℓ** se mesure suivant l’axe, sans les fils de raccordement. Elle diffère de la longueur du fil sur la bobine.

Choisissez une unité de longueur commune aux deux dimensions. Pour estimer l’inductance d’une bobine existante, sélectionnez « Inductance » et comptez les spires complètes. Pour concevoir une bobine, sélectionnez « Nombre de spires » et indiquez l’inductance visée en nH, µH ou mH.

## Formule de Wheeler pour une bobine monocouche

Avec le rayon moyen `r = D / 2` et la longueur du bobinage `ℓ` exprimés en pouces, l’inductance approximative en microhenrys vaut `L = r² × N² / (9r + 10ℓ)`. Le calculateur utilise 25,4 mm par pouce pour convertir les dimensions métriques.

Pour une bobine de 1 pouce de diamètre, de 1 pouce de long et de 20 spires, on obtient `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)`, soit environ **6,90 µH**. À diamètre et longueur constants, doubler le nombre de spires quadruple l’inductance estimée.

## Combien de spires pour 10 µH ?

Avec les mêmes dimensions, en isolant N, on trouve environ **24,08 spires**. À longueur de bobinage constante, 24 spires donnent environ 9,93 µH et 25 spires environ 10,78 µH. Ajustez l’espacement pour conserver la même longueur de bobinage. Si le fil ne tient pas, modifiez les dimensions et refaites le calcul. Le [convertisseur de calibres de fil AWG](/fr/tools/awg-wire-size-converter/) donne le diamètre du fil nu. Prévoyez de la place pour l’isolant.

## Quand mesurer l’inductance réelle

L’approximation est plus fiable lorsque la longueur du bobinage dépasse 0,4 fois le diamètre. Un très faible nombre de spires, un grand espacement, du métal à proximité ou une capacité parasite peuvent modifier le résultat. Les noyaux en ferrite, les bobinages multicouches et les spirales planes nécessitent d’autres modèles. Pour accorder un circuit, mesurez la bobine terminée avec un inductancemètre et utilisez la valeur mesurée dans le [calculateur de fréquence de résonance LC](/fr/tools/lc-resonant-frequency-calculator/).
