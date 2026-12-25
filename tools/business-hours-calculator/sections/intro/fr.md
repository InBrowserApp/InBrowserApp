## Combien d’heures ouvrées entre deux dates ?

Sélectionnez **Heures entre deux dates** et saisissez les deux dates et heures. Réglez les jours et les horaires de travail. Seules les parties de l’intervalle qui chevauchent ces horaires comptent. Pour exclure le déjeuner, saisissez le début et la fin de la pause. Indiquez les jours fériés ou fermetures d’une journée, un par ligne, comme `2026-03-09`.

Par exemple, un bureau ouvre du lundi au vendredi de 09:00 à 17:00. Du vendredi à 15:30 au lundi à 11:00, on compte 90 minutes le vendredi et 120 le lundi. Cela fait **3 heures 30 minutes**, soit **3,5 heures décimales**.

## Quand une réponse est-elle attendue ?

Sélectionnez **Ajouter des heures ouvrées** pour calculer une échéance d’accord de niveau de service (SLA). Avec les mêmes horaires et sans pause, une demande reçue vendredi à 15:30 avec un délai de réponse de huit heures arrive à échéance lundi à 15:30. Une pause de 12:00 à 13:00 reporte l’échéance à 16:30. Si le lundi est férié, elle passe au mardi à 16:30.

## Fonctionnement des horaires

Chaque jour sélectionné utilise les mêmes heures d’ouverture et de fermeture sur une journée. Le temps hors de cette plage est ignoré. Une échéance peut tomber exactement à la fermeture. Toutes les entrées utilisent la même heure locale, sans conversion de fuseau ni ajustement au changement d’heure.

Pour compter les jours ouvrés entiers, utilisez la [calculatrice de jours ouvrés](/fr/tools/business-days-calculator/). Pour des horaires différents chaque jour ou un travail de nuit, utilisez la [calculatrice d’heures de travail](/fr/tools/work-hours-calculator/).
