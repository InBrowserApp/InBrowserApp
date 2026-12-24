## À quelle fréquence prendre une photo ?

Choisissez **Intervalle de prise de vue** et saisissez la durée de l’événement, la durée vidéo souhaitée et la fréquence d’images en lecture. Pour un extrait de 30 secondes à 24 i/s, il faut `30 × 24 = 720` photos. Sur une heure, prenez une photo toutes les `3600 / 720 = 5` secondes.

Réglez l’intervalle du début d’une exposition au début de la suivante. Prévoyez du temps pour l’obturateur, l’écriture du fichier et la réduction du bruit. Si votre appareil n’accepte que des secondes entières, essayez ces réglages dans **Durée de la vidéo** pour vérifier le résultat.

## Compter les images et planifier la prise de vue

La première photo est prise à zéro. Une photo prévue exactement à la fin est exclue. Par exemple, une fenêtre de 12 secondes avec un intervalle de 5 secondes comprend des prises à 0, 5 et 10 secondes. Chaque photo fournit une image. Divisez le nombre par la fréquence d’images pour obtenir la durée de l’extrait.

Pour un extrait cible, la calculatrice arrondit le nombre d’images nécessaire au supérieur afin que la vidéo dure au moins aussi longtemps que demandé. **Durée de prise de vue** réserve un intervalle complet par photo. Avec 720 photos à 5 secondes d’intervalle, la dernière exposition commence à 59 minutes 55 secondes. La fenêtre complète est de 60 minutes.

## Quel espace de stockage faut-il ?

Multipliez le nombre de photos par leur taille moyenne. À 4 Mo par photo, 720 photos nécessitent environ 2,88 Go (1000 Mo par Go). Prévoyez une marge pour les tailles variables. Cette estimation ne couvre que les images sources.

Utilisez le [calculateur de timecode](/fr/tools/timecode-calculator/) pour convertir les images en timecode de montage ou le [modificateur de vitesse vidéo](/fr/tools/video-speed-changer/) pour ajuster un extrait existant.
