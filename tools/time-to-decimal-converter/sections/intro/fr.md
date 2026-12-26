## Convertir une feuille de temps en heures décimales

Collez une durée par ligne. Vous pouvez mélanger heures et minutes, heures avec secondes et heures décimales dans une colonne. Copiez une colonne de résultats dans votre tableur. Les lignes vides restent en place et chaque ligne est convertie séparément.

Par exemple, **7:30 vaut 7,5 heures** car 30 minutes représentent une demi-heure. Saisir 7,30 en décimal signifie 7 heures et 18 minutes. Les deux-points séparent les unités de temps ; le séparateur décimal indique une fraction d’heure.

## Convertir dans les deux sens

- **Temps vers décimal** : divisez les minutes par 60 et les secondes par 3 600, puis ajoutez-les aux heures. Pour `2:15:36`, on obtient `2 + 15/60 + 36/3600 = 2,26` heures.
- **Décimal vers temps** : multipliez par 3 600 et arrondissez à la seconde près. Pour 7,25 heures, 26 100 secondes donnent `7:15:00`.
- **Longues durées et corrections** : `27:15` donne 27,25 heures. Une déduction de `-0:30` donne −0,5 heure. Dans un tableur, utilisez le format de durée `[h]:mm:ss` pour afficher plus de 24 heures.

## Arrondi pour la facturation et la paie

La colonne décimale utilise au maximum le nombre de décimales choisi. Quatre décimales préservent les secondes entières lors de la conversion inverse. Avec deux décimales, une minute est arrondie à 0,02 heure, soit 72 secondes après conversion inverse. La colonne de temps utilise toujours la saisie d’origine.

Pour un total, utilisez l’[additionneur de temps](/fr/tools/time-adder/) avant d’arrondir. Pour les heures de début et de fin avec pauses, utilisez le [calculateur d’heures de travail](/fr/tools/work-hours-calculator/).
