## Lister toutes les dates entre deux dates

Choisissez les dates de début et de fin. Gardez **Jours** avec un intervalle de **1** pour obtenir chaque jour calendaire, ou choisissez **Semaines** et saisissez **2** pour une fréquence de deux semaines à partir de la première date. La date de fin apparaît uniquement si elle correspond à la fréquence. Pour ne lister que les jours de semaine ou de week-end, sélectionnez les jours correspondants.

Par exemple, du vendredi `2026-05-01` au mardi `2026-05-05`, **Du lundi au vendredi** renvoie les 1er, 4 et 5 mai. Les jours fériés sont inclus. Pour compter les jours ouvrés en excluant certains jours fériés, utilisez le [calculateur de jours ouvrés](../business-days-calculator/).

## Que se passe-t-il les 29, 30 ou 31 ?

Les dates mensuelles suivent le jour initial du mois. Une liste commençant le `2024-01-31` se poursuit avec `2024-02-29`, `2024-03-31` et `2024-04-30`. En commençant le 30 avril, on obtient le 30 mai, même si le 30 avril est le dernier jour de son mois. Pour des règles calendaires plus complexes, essayez le [testeur RRULE](../rrule-tester/).

## Coller les dates dans Excel ou Google Sheets

Le format par défaut `YYYY-MM-DD` conserve l’ordre des années, mois et jours lors d’un tri textuel. Une date comme `03/04/2026` peut désigner le 4 mars ou le 3 avril selon les paramètres régionaux. Formatez la colonne de destination en texte avant le collage pour conserver l’affichage exact.

Ajoutez la colonne des jours pour placer le nom du jour après une tabulation. Copiez la liste ou téléchargez un fichier texte UTF-8 contenant une ligne par date. Une liste peut contenir jusqu’à 10 000 dates. Les dates suivent les années bissextiles grégoriennes et ne changent pas avec l’heure d’été.
