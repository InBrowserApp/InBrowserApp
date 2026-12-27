## Calculer le TSS à vélo

Saisissez votre puissance au seuil fonctionnel (FTP) à la date de la sortie et la puissance normalisée (NP) indiquée par votre compteur ou application. Utilisez la durée pendant laquelle le chronomètre de l’activité fonctionnait, sans les pauses. Vous pouvez saisir 90 minutes ou 1 heure et 30 minutes. Les champs de temps vides valent zéro.

Pour importer une sortie, ouvrez une activité FIT contenant une séance de vélo. Le calculateur lit les champs enregistrés `normalized_power` et `total_timer_time`. Vous indiquez la FTP séparément. Certains appareils enregistrent des mesures de puissance sans enregistrer la NP. Le calculateur ne la reconstitue pas à partir de ces mesures et ne la remplace pas par la puissance moyenne.

## Training Stress Score et Intensity Factor

L’Intensity Factor (IF) est la puissance normalisée divisée par la FTP. Multipliez la durée en heures par le carré de l’IF, puis par 100 pour obtenir le Training Stress Score (TSS) basé sur la puissance.

Pour 90 minutes à 200 W de NP et une FTP de 250 W, l’IF est `200 ÷ 250 = 0,8`. La sortie donne `1,5 × 0,8² × 100 = 96` TSS, soit 64 points par heure. Une heure à FTP donne 100 TSS. Des efforts courts et intenses peuvent avoir un IF supérieur à 1. Le calcul utilise le rapport non arrondi.

## Pourquoi mon score diffère-t-il de celui de mon application ?

La puissance normalisée accorde plus de poids aux efforts intenses qu’une moyenne simple. L’écart peut être important sur un parcours vallonné ou pendant des intervalles. Vérifiez la FTP à la date de la sortie, la gestion des pauses et si l’application recalcule la NP. Les scores fondés sur la fréquence cardiaque ou la course à pied utilisent d’autres méthodes. Deux sorties au même TSS peuvent présenter des profils d’intensité très différents.

Consultez la [formule TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Utilisez le [calculateur de zones de puissance](/fr/tools/cycling-power-zone-calculator/) pour convertir la FTP en zones d’entraînement ou [exportez les mesures FIT en CSV](/fr/tools/fit-to-csv-converter/) pour examiner les watts enregistrés.
