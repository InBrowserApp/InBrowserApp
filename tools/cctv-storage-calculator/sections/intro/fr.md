## Quel espace disque faut-il à vos caméras ?

Utilisez le débit moyen du flux réellement enregistré par le NVR ou DVR, audio compris s’il est activé. La résolution et la fréquence d’images ne suffisent pas à prévoir le débit. Pour des caméras au même horaire mais à débits différents, additionnez les débits et divisez par leur nombre.

Indiquez la durée de conservation souhaitée. Si vous avez un enregistreur, saisissez l’espace disponible pour les vidéos après formatage, RAID et réserves pour connaître la durée avant écrasement des anciens clips.

## Exemple avec quatre caméras

Quatre caméras à 4 Mbps chacune produisent 16 Mbps au total. Divisez par huit pour convertir les bits en octets. À 2 Mo par seconde pendant 86 400 secondes, une journée utilise **172,8 Go**. Les unités sont décimales : 1 To vaut 1 000 Go.

`Go/jour = caméras × Mbps × heures × 3 600 ÷ 8 000`

Pour 30 jours continus, prévoyez **5,184 To** hors surcharge. Avec 6 To utilisables, 6 000 Go divisés par 172,8 Go par jour donnent environ **34,72 jours**.

## Que change l’enregistrement sur mouvement ?

Si les événements couvrent un quart de la journée, saisissez 6 heures. Les mêmes caméras utiliseraient 1,296 To en 30 jours. Incluez les secondes avant et après chaque déclenchement. Vérifiez plusieurs journées chargées : mouvement, bruit nocturne et débit variable peuvent augmenter l’espace utilisé.

Utilisez le [visualiseur d’informations média](/fr/tools/media-info-viewer/) pour vérifier le débit d’un exemple ou le [calculateur de débit vidéo](/fr/tools/video-bitrate-calculator/) pour estimer la taille d’un clip.
