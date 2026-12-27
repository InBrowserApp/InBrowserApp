## Comment mesurer l’avance du filament

Après avoir changé une roue d’entraînement ou un extrudeur, vérifiez le déplacement du filament lorsque vous demandez une longueur connue. Relevez les E-steps par mm actuels dans Marlin ou `rotation_distance` dans la configuration de l’extrudeur Klipper. Ne modifiez ni le rapport d’engrenage ni les micropas pendant le test.

Suivez la procédure de votre imprimante pour avancer lentement le filament. Marquez-le assez loin de l’entrée de l’extrudeur pour que le repère reste visible. Mesurez entre l’entrée et le repère avant et après l’avance. Si la longueur déplacée est déjà connue, choisissez la longueur réelle. Mesurez le filament entrant et non le fil sortant de la buse.

Par exemple, demandez 100 mm. Si le repère passe de 120 mm à 24 mm, l’avance réelle est `120 − 24 = 96 mm`. Il manque 4 mm, soit 4 % de la demande.

## Pourquoi Marlin et Klipper corrigent en sens opposés

- **Marlin** stocke le nombre de pas par millimètre. Multipliez la valeur actuelle par l’avance demandée divisée par l’avance réelle. Dans cet exemple, `93 × 100 / 96 = 96.875` pas par mm.
- **Klipper** utilise le déplacement par rotation. Multipliez la valeur actuelle par l’avance réelle divisée par l’avance demandée. Ici, `22.68 × 96 / 100 = 21.7728`. Arrondie à trois décimales, la nouvelle valeur est `21.773`.

Le calculateur copie uniquement le nombre avec un point décimal et ne se connecte jamais à l’imprimante. Suivez la documentation du firmware pour appliquer le réglage et refaire le test. Consultez le [guide Klipper sur la distance de rotation](https://www.klipper3d.org/Rotation_Distance.html).

## Quand répéter la mesure

Si les mesures varient, vérifiez le patinage des engrenages, la résistance de la bobine ou une obstruction partielle avant de modifier la calibration. Une avance régulière peut quand même produire de mauvaises impressions si le multiplicateur de débit du slicer est incorrect ou si la tête ne fond pas le filament assez vite. Vérifiez séparément le [débit volumique](/fr/tools/3d-printing-flow-rate-calculator/). Pour préparer l’impression suivante, [estimez le filament restant](/fr/tools/remaining-filament-calculator/).
