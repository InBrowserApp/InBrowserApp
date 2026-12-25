## Choisir une résistance pour une LED

Saisissez la tension d’alimentation CC, la tension directe d’une LED au courant prévu, ce courant en milliampères et le nombre de LED identiques en série. Consultez la fiche technique de la LED. La tension directe varie selon le composant, le courant et la température, même entre LED de même couleur.

Avec une alimentation de **5 V**, une LED de **2 V** et un courant cible de **12 mA**, la résistance présente une chute de 3 V. La résistance calculée vaut 250 Ω. La première valeur E24 égale ou supérieure est **270 Ω**. Aux tensions indiquées, le courant est d’environ 11,11 mA et la résistance dissipe 33,33 mW.

## Formule de résistance en série et valeurs E24

Soustrayez la tension totale des LED de la tension d’alimentation. Divisez la tension restante par le courant cible en ampères avec la [loi d’Ohm](/fr/tools/ohms-law-calculator/). En milliampères, la formule en ohms est `R = 1000 × (Vs − N × Vf) / I`. Si l’alimentation ne couvre pas les chutes de tension des LED en laissant une tension pour la résistance, réduisez le nombre de LED en série.

E24 est une série de 24 valeurs préférentielles de résistance par décade. Arrondir au-dessus maintient le courant estimé au plus à la cible dans les conditions nominales. Utilisez la [calculatrice de code couleur des résistances](/fr/tools/resistor-color-code-calculator/) pour vérifier les anneaux.

## Quelle puissance nominale choisir ?

La puissance de la résistance en watts est `P = V² / R`, où V est la tension à ses bornes. Vérifiez la tension d’alimentation maximale, la tension directe minimale des LED et la résistance minimale compte tenu de la tolérance. Tenez compte de la chaleur et de la courbe de déclassement du fabricant. Ne prenez pas le courant maximal absolu de la LED comme cible.

Utilisez une résistance distincte pour chaque branche en parallèle. Cette calculatrice couvre les circuits indicateurs CC basse tension. Les LED de forte puissance nécessitent généralement un pilote à courant constant.
