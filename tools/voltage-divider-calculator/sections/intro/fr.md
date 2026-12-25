## Calculer un diviseur de tension

Choisissez la valeur inconnue. Saisissez la tension d’entrée et les deux résistances, ou la tension de sortie souhaitée et une résistance. R1 relie l’alimentation à la sortie, R2 relie la sortie à la masse. Choisissez Ω, kΩ ou MΩ. À vide, le même courant traverse les deux résistances ; la sortie est la tension aux bornes de R2.

`Vout = Vin × R2 / (R1 + R2)`

Avec 5 V et deux résistances de 10 kΩ, on obtient **2,5 V**. Pour obtenir 2 V à partir de 5 V avec R1 = 15 kΩ, sélectionnez R2 : il faut **10 kΩ**.

## Pourquoi la tension baisse sous charge

Une charge résistive RL entre la sortie et la masse est en parallèle avec R2. Remplacez R2 par `R2 × RL / (R2 + RL)`. Avec les deux résistances de 10 kΩ, une charge de 10 kΩ ramène la branche inférieure à 5 kΩ. La sortie baisse à environ **1,667 V** et le courant d’entrée vaut environ 0,333 mA. Pour calculer R2, la résistance nécessaire de la branche inférieure est `R1 × Vout / (Vin − Vout)`. Elle doit être inférieure à RL ; sinon aucune valeur positive finie de R2 ne convient.

## Choisir des résistances pratiques

Ce modèle suppose une source continue idéale et des résistances fixes. Utilisez un diviseur pour les signaux ou les références ; un courant variable peut modifier fortement la tension. Vérifiez les tolérances et les limites d’entrée. Utilisez la [loi d’Ohm](/tools/ohms-law-calculator/) pour la puissance dissipée ou le [DC Circuit Lab](/tools/dc-circuit-lab/) pour les chutes de tension.
