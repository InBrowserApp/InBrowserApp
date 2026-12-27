## Combien de millisecondes dure un échantillon audio ?

À 48 kHz, un échantillon dure environ 0,020833 ms. À 44,1 kHz, il dure environ 0,022676 ms. Utilisez la fréquence du projet en hertz, par exemple `48000`. En stéréo, comptez les trames d’échantillons. Les échantillons gauche et droit au même instant forment une trame.

Pour convertir les échantillons en millisecondes, multipliez leur nombre par 1 000 et divisez par la fréquence. Si un plug-in indique un retard de 480 échantillons à 48 kHz, ce retard vaut `480 × 1000 / 48000 = 10 ms`. Vérifiez si votre logiciel le compense déjà avant de déplacer un clip.

## Convertir des millisecondes en échantillons

Multipliez la durée en millisecondes par la fréquence et divisez par 1 000. Pour une édition de 5 ms à 44,1 kHz, le résultat est `5 × 44100 / 1000 = 220.5` échantillons. Un éditeur qui déplace les clips par échantillons entiers a besoin d’un arrondi. Le convertisseur arrondit ici la moitié au supérieur à 221 échantillons, soit environ 5,011338 ms.

Pour un délai lié au tempo, utilisez d’abord le [calculateur BPM en millisecondes](/fr/tools/bpm-to-ms-calculator/) puis saisissez cette durée ici.

## Quelle latence ajoute un tampon audio ?

Un tampon de 256 échantillons à 48 kHz contient environ 5,333 ms d’audio. Diviser sa taille par deux divise ce temps par deux et laisse moins de temps à l’ordinateur pour traiter chaque bloc. En cas de clics ou de coupures, essayez un tampon plus grand.

Le tableau montre un tampon. L’enregistrement et l’écoute peuvent impliquer tampons d’entrée et de sortie, convertisseurs, pilotes et plug-ins. Pour connaître la latence aller-retour réelle, mesurez un enregistrement en boucle. Pour l’espace nécessaire, utilisez le [calculateur de taille de fichier audio](/fr/tools/audio-file-size-calculator/).
