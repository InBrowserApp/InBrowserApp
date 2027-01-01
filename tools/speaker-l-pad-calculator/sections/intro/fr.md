## Comment calculer un L-pad pour un tweeter

Si la sensibilité du tweeter dépasse celle du woofer de 3 dB dans les mêmes conditions de mesure, commencez par une atténuation de 3 dB. Saisissez l’impédance du haut-parleur concerné et l’atténuation souhaitée en valeur positive. Le calculateur détermine deux résistances qui, dans un modèle purement résistif, maintiennent l’impédance d’entrée égale à celle du haut-parleur.

Branchez le L-pad en sortie de la section passe-haut du [filtre de l’enceinte](../speaker-crossover-calculator/). Les deux cercles à gauche représentent les bornes d’entrée. Placez R1 en série avec le haut-parleur et branchez R2 directement aux bornes du haut-parleur, repéré par Z sur le schéma. Le L-pad ne remplace pas le filtre passe-haut.

## Exemple avec un haut-parleur de 8 Ω

Pour une atténuation de 6 dB, comptez environ 3,99 Ω en série et 8,04 Ω en parallèle. Avec 10 W à l’entrée du circuit, R1 dissipe environ 4,99 W, R2 environ 2,50 W et le haut-parleur reçoit environ 2,51 W.

Pour tester des composants que vous avez sous la main, sélectionnez « Vérifier les résistances » et saisissez leurs valeurs réelles. Avec R1 de 4 Ω et R2 de 8 Ω, le même haut-parleur reçoit la moitié de la tension d’entrée. L’atténuation est d’environ 6,02 dB et l’impédance d’entrée de 8 Ω.

## Formules et puissances nominales

Pour une atténuation A en décibels et un haut-parleur d’impédance Z, le rapport des tensions vaut `k = 10^(−A/20)`. Les résistances idéales valent `R1 = Z(1 − k)` et `R2 = Zk/(1 − k)`. Pour d’autres valeurs, l’association en parallèle de R2 et Z constitue la branche inférieure d’un [pont diviseur de tension](../voltage-divider-calculator/). Ajoutez R1 à l’impédance équivalente de cette branche pour obtenir l’impédance d’entrée.

L’impédance réelle d’un haut-parleur varie avec la fréquence. Vérifiez la charge vue par le filtre et l’amplificateur, mesurez la réponse et tenez compte des tolérances des composants. Utilisez des résistances de puissance correctement refroidies et de puissance nominale supérieure à la dissipation calculée. Respectez les consignes du fabricant sur la réduction de la puissance admissible en fonction de la température.
