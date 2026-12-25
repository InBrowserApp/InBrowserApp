## Comment ajouter un timestamp à un message Discord ?

Choisissez le fuseau horaire de l’événement et saisissez-y la date et l’heure. Copiez une balise et collez-la directement dans votre message, sans accents graves. L’aperçu utilise le fuseau de votre appareil. Discord affiche le même instant dans le fuseau et la langue de chaque personne : la date peut donc différer d’un jour.

## Quel format de timestamp Discord choisir ?

Pour annoncer un événement, associez la date et l’heure complètes à un compte à rebours. Par exemple, `<t:1767225600:F>` et `<t:1767225600:R>` désignent tous deux le 1er janvier 2026 à 00:00 UTC. Le premier affiche le jour de la semaine, la date et l’heure. Le second évolue à l’approche de l’événement, puis indique le temps écoulé.

Les [formats de timestamp Discord](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) distinguent les majuscules des minuscules. Utilisez `t` ou `T` pour l’heure, `d` ou `D` pour une date, `f` ou `F` pour une date avec le nom du mois et l’heure, et `s` ou `S` pour une date numérique avec l’heure. L’aperçu donne une approximation des formulations et des arrondis de Discord.

## Pourquoi l’heure semble-t-elle incorrecte ?

Discord utilise des secondes Unix entières. Coller des millisecondes ajoute trois chiffres. Vérifiez un nombre existant avec le [convertisseur de timestamp Unix](/fr/tools/unix-timestamp-converter/). Le jour du recul de l’horloge, une même heure locale peut exister deux fois. Choisissez le décalage UTC voulu avant de copier. Utilisez le [planificateur de réunion](/fr/tools/meeting-time-planner/) pour trouver une heure adaptée à plusieurs villes.
