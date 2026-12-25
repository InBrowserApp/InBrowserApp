## Quelle tension arrive aux bornes d’une lampe de 12 V ?

Saisissez la tension d’alimentation en charge, le courant absorbé par l’appareil et la **longueur du câble à l’aller**, de la source à l’appareil. Choisissez le matériau du conducteur, puis indiquez la section du métal en mm² ou sélectionnez un calibre AWG (American Wire Gauge). Ne tenez pas compte de l’isolant.

Pour une lampe de 12 V qui absorbe 5 A au bout de 10 m de câble en cuivre de 2,5 mm², le courant parcourt 20 m au total. La résistance de la boucle est de 0,13792 Ω. La chute de tension dans le câble est de 0,6896 V (environ 5,75 %). Il reste donc environ 11,31 V aux bornes de la lampe. Les deux conducteurs dissipent ensemble 3,448 W.

## Calculer la résistance du câble et la perte de puissance en courant continu

Pour deux fils identiques, la résistance de la boucle se calcule avec la formule `R = 2 × ρ × L / A`. La longueur aller L s’exprime en mètres et la section A d’un seul conducteur en mm². Le calculateur utilise les résistivités ρ approximatives à 20 °C de 0,01724 Ω·mm²/m pour le cuivre et de 0,02826 Ω·mm²/m pour l’aluminium. Un pied vaut 0,3048 m. Plus le numéro AWG est petit, plus la section du conducteur est grande.

La chute de tension vaut `ΔV = I × R`, comme dans le [Calculateur de la loi d’Ohm](/fr/tools/ohms-law-calculator/). Pour l’exprimer en pourcentage, divisez-la par la tension d’alimentation et multipliez le résultat par 100. Pour obtenir la tension aux bornes de la charge, soustrayez la chute de tension de la tension d’alimentation. La puissance perdue dans le câble vaut `P = I² × R`. À résistance égale, doubler le courant multiplie donc la perte de puissance par quatre.

## Qu’est-ce qui peut faire varier la tension réelle ?

Le calcul suppose un courant continu d’intensité constante et une seule charge en bout de câble. L’échauffement des fils, les connecteurs et les épissures peuvent augmenter la résistance. Un appareil régulé peut absorber davantage de courant lorsque la tension baisse. Vérifiez la tension d’entrée minimale de l’appareil et mesurez la tension à ses bornes en charge.

Utilisez le [Convertisseur watts en ampères](/fr/tools/watts-to-amps-calculator/) pour estimer le courant à partir de la puissance d’entrée en courant continu ou le [Calculateur d’autonomie de batterie](/fr/tools/battery-runtime-calculator/) pour estimer la durée de fonctionnement. Avant de choisir un câble, vérifiez séparément les intensités admissibles, les dispositifs de protection et les règles de câblage locales.
