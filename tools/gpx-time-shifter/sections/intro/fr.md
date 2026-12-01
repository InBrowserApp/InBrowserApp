## Décaler les horodatages d’une trace GPX

Ouvrez un fichier `.gpx` et choisissez **Appliquer un décalage**. Saisissez une valeur positive pour décaler la trace vers plus tard, ou négative pour la décaler vers plus tôt. Choisissez les secondes, les minutes, les heures ou les jours comme unité. Cette méthode permet de corriger l’horloge d’un appareil ou un décalage de fuseau horaire connu.

## Définir le premier horodatage de la trace

Choisissez **Définir le premier horodatage** si vous connaissez l’heure réelle de début de l’activité. Saisissez la nouvelle date et heure UTC du premier point de trace horodaté dans l’ordre du fichier. La même correction s’applique à tous les points de trace horodatés, ce qui conserve les intervalles entre les points et les segments.

## Lire les heures d’origine et corrigées

L’aperçu affiche le premier et le dernier point horodaté en UTC. Quand un horodatage du fichier contient un décalage par rapport à UTC, ce décalage est pris en compte. Les horodatages sans fuseau indiqué sont interprétés en UTC. Le GPX téléchargé enregistre les horodatages corrigés en UTC et conserve les fractions de seconde.

## Télécharger le GPX corrigé

Le fichier téléchargé conserve les coordonnées, les altitudes, la structure de la trace et les champs d’extension. L’outil met à jour les horodatages des points de trace enregistrés. Essayez l’exemple pour tester les deux méthodes de correction avant d’ouvrir votre fichier. Le traitement se fait directement dans votre navigateur.
