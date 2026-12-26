## Quelle puissance faut-il à mon casque ?

Relevez la sensibilité et l’impédance nominale de votre casque filaire. Choisissez l’unité de la fiche technique. **dB/mW** indique le niveau de pression acoustique (SPL) à 1 milliwatt. **dB/V** à 1 volt efficace. Le sélecteur indique comment interpréter la valeur saisie et le résultat donne l’équivalent dans l’autre unité. Si la fiche indique uniquement des dB, vérifiez auprès du fabricant si la mesure a été faite à 1 mW ou à 1 V.

Saisissez le niveau cible et une marge pour les crêtes brèves. Par exemple, 80 dB SPL avec 20 dB de marge demandent une sortie capable de 100 dB SPL. C’est un exemple de dimensionnement. Une exposition prolongée à des niveaux élevés peut endommager l’audition.

## De la sensibilité aux milliwatts et aux volts

Pour 100 dB/mW et 32 Ω, atteindre 100 dB SPL demande **1 mW par canal**, soit environ 0,179 V et 5,59 mA efficaces. La sensibilité équivalente est de 114,95 dB/V. À la même impédance, un casque à 100 dB/V demande 1 V efficace ou 31,25 mW pour le même niveau.

Soit R l’impédance en ohms et L le niveau cible avec marge. Pour une sensibilité S en dB/mW, calculez la puissance P en milliwatts. En dB/V, soustrayez d’abord `10 × log₁₀(1000 / R)` pour obtenir S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Comparer un DAC ou un ampli casque

Comparez le résultat à la puissance par canal de l’ampli à la même impédance. Une valeur à 32 Ω ne suffit pas à connaître la tension fournie à 300 Ω. Tension et courant sont des valeurs efficaces pour le niveau choisi. Les crêtes instantanées peuvent être plus élevées.

L’estimation considère le casque comme une charge résistive. Impédance et sensibilité varient selon la fréquence, l’ajustement et la mesure. Le résultat ne mesure pas l’exposition réelle et ne prédit pas la position du volume. Utilisez le [calculateur de la loi d’Ohm](/fr/tools/ohms-law-calculator/) pour les valeurs électriques ou le [calculateur de décibels](/fr/tools/decibel-calculator/) pour combiner des niveaux indépendants.
