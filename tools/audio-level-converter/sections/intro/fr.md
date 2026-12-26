## Convertir les dBu et dBV en volts

Comparez le niveau de sortie d’une interface audio aux caractéristiques d’entrée d’une console ou d’un amplificateur. Saisissez le niveau dans son unité d’origine. Pour partir d’une mesure, modifiez plutôt la tension efficace.

Les deux échelles décrivent des rapports de tension. Ce convertisseur utilise les références arrondies courantes de **0,775 V efficace pour 0 dBu** et **1 V efficace pour 0 dBV**. Certaines spécifications utilisent la référence historique d’environ 0,7746 V pour les dBu ; les derniers chiffres peuvent donc différer.

- Depuis les dBu : `V RMS = 0,775 × 10^(dBu / 20)`.
- Depuis les dBV : `V RMS = 10^(dBV / 20)`.
- Depuis la tension : `niveau = 20 × log₁₀(V RMS / référence)`. Zéro volt n’a pas de niveau fini en décibels.

## Quelle différence entre +4 dBu et −10 dBV ?

Un niveau ligne nominal professionnel de **+4 dBu** vaut environ **1,228 V efficace**. Un niveau grand public courant de **−10 dBV** vaut environ **0,316 V efficace**. L’écart est d’environ **11,79 dB** car les tensions de référence diffèrent. Vérifiez séparément le niveau d’entrée maximal pour évaluer l’écrêtage.

## Lire une sinusoïde à l’oscilloscope

Pour une sinusoïde centrée sur zéro, la tension de crête est la tension efficace multipliée par `√2`. La tension crête à crête vaut deux fois la crête. Une sinusoïde de **2 Vpp** a une crête de **1 V** et une tension efficace d’environ **0,707 V**. La musique et d’autres formes d’onde peuvent avoir des rapports différents.

Les valeurs numériques en dBFS nécessitent un étalonnage de l’interface pour obtenir une tension analogique. La pression acoustique en dB SPL dépend aussi du transducteur. Pour estimer la puissance dans une charge résistive, utilisez le [calculateur de la loi d’Ohm](/fr/tools/ohms-law-calculator/) avec la tension efficace et la résistance. Pour la sensibilité et les niveaux d’écoute du casque, utilisez le [calculateur de puissance pour casque](/fr/tools/headphone-power-calculator/).
