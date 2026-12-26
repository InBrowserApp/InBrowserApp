## Quelle indisponibilité autorise une disponibilité de 99,9 % ?

Un accord de niveau de service (SLA) peut garantir une disponibilité de 99,9 %. Pour un service continu, 0,1 % de la période de mesure reste pour les interruptions. Cela représente **43 minutes 12 secondes** sur 30 jours et **44 minutes 38,4 secondes** sur 31 jours. Utilisez le nombre de jours prévu par l’accord, soit 366 pour une année bissextile.

## Comparez un incident à votre objectif

Choisissez une valeur prédéfinie ou saisissez un pourcentage, puis le nombre de jours. Pour calculer la disponibilité réelle, additionnez les minutes d’indisponibilité en ne comptant qu’une fois les incidents qui se chevauchent. Par exemple, 45 minutes d’indisponibilité sur 30 jours donnent environ 99,89583 % de disponibilité, soit **1 minute 48 secondes au-dessus** de la limite à 99,9 %.

- Indisponibilité autorisée en minutes = jours × 1 440 × (1 − objectif en pourcentage / 100).
- Disponibilité réelle (%) = 100 × (1 − indisponibilité en minutes / nombre total de minutes).

Additionnez les durées avec le [calculateur de temps](../time-adder/). Divisez les secondes par 60 pour obtenir des minutes. Laissez le champ d’indisponibilité vide pour comparer les objectifs sans incident.

## Que compte-t-on comme indisponibilité ?

Ce calcul suppose un service continu 24 h/24 et 7 j/7. Vérifiez le traitement des maintenances prévues, interruptions partielles et périodes exclues par votre fournisseur. Un accord fondé sur les requêtes réussies nécessite plutôt leur nombre. Pour une échéance limitée aux heures de bureau, utilisez le [calculateur d’heures ouvrées](../business-hours-calculator/).
