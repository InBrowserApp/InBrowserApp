## Convertir angle et vitesse d’obturation

Choisissez la cadence d’enregistrement de la caméra. Saisissez l’angle d’obturation pour calculer le temps de pose, ou choisissez la vitesse d’obturation et saisissez une fraction comme `1/50` pour trouver l’angle. La comparaison indique comment conserver le même angle en changeant de cadence. Utilisez le réglage disponible le plus proche et vérifiez l’angle réel si la vitesse exacte est indisponible.

Un obturateur rotatif de caméra argentique expose chaque image à travers une ouverture mesurée en degrés. Les caméras numériques utilisent la même convention pour décrire la part de chaque intervalle d’image pendant laquelle la lumière est captée.

- Temps de pose en secondes = angle d’obturation ÷ (360 × images par seconde).
- Angle d’obturation = temps de pose en secondes × images par seconde × 360.

À 24 i/s, `1/50` s donne 172,8°. À 25 i/s, la même vitesse donne 180°. Un angle de 360° couvre un intervalle d’image entier : c’est la limite supérieure de ce calcul. La lecture du capteur peut limiter le temps de pose maximal disponible.

## Que signifie la règle d’obturation à 180° ?

À 180°, l’obturateur est ouvert pendant la moitié de chaque intervalle d’image. À 24 i/s, cela représente `1/48` s, soit environ 20,83 ms ; à 60 i/s, `1/120` s. Pour un ralenti enregistré à 120 i/s et lu à 24 i/s, indiquez **120 i/s** dans le calculateur. À 180°, le temps de pose est alors de `1/240` s.

Un angle plus petit réduit le flou de mouvement et laisse entrer moins de lumière. Un angle plus grand produit davantage de flou à cadence égale. La règle des 180° est un point de départ. Faites un essai sous l’éclairage réel : les LED à intensité variable et les luminaires alimentés sur secteur peuvent provoquer un scintillement même à 180°.

## Cadences fractionnaires

Les préréglages 23,976, 29,97 et 59,94 i/s utilisent `24000/1001`, `30000/1001` et `60000/1001` i/s. Une cadence personnalisée utilise la valeur saisie. Par exemple, 180° avec le préréglage 23,976 donne environ `1/47,952` s.

Le [calculateur de timecode SMPTE](/fr/tools/timecode-calculator/) convertit les numéros d’image en positions sur la timeline. Si l’image est trop lumineuse à la vitesse choisie, le [calculateur de filtre ND](/fr/tools/nd-filter-calculator/) indique la quantité de lumière transmise par un filtre.
