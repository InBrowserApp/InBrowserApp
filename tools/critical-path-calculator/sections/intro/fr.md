## Comment trouver le chemin critique d’un projet ?

Saisissez une tâche par ligne dans l’ordre **nom, durée, prédécesseurs**. Séparez les champs par un point-virgule ou une tabulation. Avec `Développement;3;Conception,Relecture`, la tâche Développement dure trois unités de temps et attend la fin de Conception et de Relecture. Collez les lignes du tableur sans en-tête. Les noms doivent correspondre exactement, mais les lignes peuvent être dans n’importe quel ordre.

Gardez une seule unité, par exemple les heures ou les jours ouvrés. Indiquez 0 pour un jalon. Les dates sont comptées depuis le début du projet. Une tâche de deux jours qui commence à 0 finit à 2, date à laquelle la suivante peut débuter. Le calcul suppose les ressources disponibles et ne prévoit ni interruption de calendrier ni délai supplémentaire entre tâches.

Dans l’exemple, Planification prend 2 jours, Conception 4 et Développement 3. Le jalon Mise en ligne n’ajoute aucune durée. Ce chemin prend **9 jours**. Rédaction et Relecture occupent ensemble 3 jours en parallèle de Conception. Additionner toutes les durées surestimerait donc celle du projet.

## Quelle différence entre marge totale et marge libre ?

La marge totale est le retard possible sans repousser la fin du projet. La marge libre est le retard possible sans décaler le début au plus tôt d’un successeur direct. Toutes les tâches sans successeur ont pour échéance la fin du projet.

Rédaction finit à 4 et Relecture peut commencer immédiatement. Rédaction dispose de **1 jour de marge totale** et sa marge libre est nulle. Un jour de retard décale Relecture à 5, mais Développement peut encore commencer à 6. Rédaction et Relecture se partagent ce jour. L’utiliser deux fois retarderait la mise en ligne.

## Comment la méthode du chemin critique (CPM) traite-t-elle les chemins de même durée ?

Le calcul en avant retient la plus tardive des fins au plus tôt des prédécesseurs comme début au plus tôt, puis ajoute la durée. Le calcul en arrière prend le premier des débuts au plus tard des successeurs comme fin au plus tard, puis retranche la durée. La marge totale est la différence entre le début au plus tard et le début au plus tôt.

Passez la durée de Relecture de 1 à 2 jours. Les deux branches se terminent à 6 et le projet dure toujours 9 jours. Parcourez les deux chemins critiques avec les boutons de navigation. Raccourcir une seule branche laisse l’autre à sa durée initiale.
