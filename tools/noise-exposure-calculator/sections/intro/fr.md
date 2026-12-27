## Quelle exposition au bruit représente 100 % ?

Quatre heures à **85 dBA** représentent **50 %** de la dose quotidienne recommandée. Une heure à **91 dBA** ajoute **50 %**. Ensemble, ces cinq heures atteignent **100 %**, soit l’équivalent de **85 dBA pendant huit heures** selon la règle des 3 dB du NIOSH.

Saisissez le niveau sonore pondéré A représentatif et la durée de chaque tâche successive. Pour 90 minutes, saisissez 1 heure et 30 minutes. Laissez vide un champ de durée inutilisé. Ajoutez jusqu’à 20 périodes totalisant au maximum 24 heures. Si des machines fonctionnent simultanément, utilisez le niveau combiné au poste du travailleur pour cette période. Le [calculateur de décibels](../decibel-calculator/) permet de combiner des sources indépendantes simultanées.

## Comment calculer la dose quotidienne de bruit ?

La [limite d’exposition recommandée par le NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) est de 85 dBA pendant huit heures. Chaque augmentation de 3 dB divise par deux la durée donnant la même dose. Par exemple, deux heures à 88 dBA contribuent autant que quatre heures à 85 dBA.

Pour un niveau L en dBA, la durée de référence en heures est `T = 8 × 2^((85 − L) / 3)`. Divisez chaque durée en heures par sa durée de référence et additionnez les fractions pour obtenir D. La dose quotidienne est `100 × D` pour cent. La moyenne pondérée sur huit heures en dBA est `85 + 3 × log₂(D)`. Seuls les résultats affichés sont arrondis.

## Quelles mesures utiliser ?

Utilisez des mesures étalonnées à la position de l’oreille. Les [paramètres du dosimètre du NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) prévoient un seuil de 80 dBA. Omettez les périodes de bruit stable sous 80 dBA. Pour un bruit fluctuant, notamment autour de ce seuil, utilisez un dosimètre individuel. Une mesure ponctuelle peut manquer des épisodes bruyants.

Cette estimation ne couvre que les périodes saisies. Elle ne peut pas évaluer les bruits impulsionnels, tenir compte de l’ajustement des protecteurs auditifs ni certifier la conformité aux règles de santé au travail. Une dose inférieure à 100 % ne garantit pas une protection contre la perte auditive. D’autres normes peuvent utiliser un seuil ou un facteur d’échange différent.
