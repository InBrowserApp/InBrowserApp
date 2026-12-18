## Comment changer la tonalité d’une chanson

Choisissez une piste d’accompagnement ou essayez le carillon à trois notes. Réglez **Décalage de hauteur (demi-tons)** et sélectionnez **Modifier la hauteur**. Comparez les enregistrements avec les deux lecteurs. Si les notes les plus aiguës sont difficiles à chanter, commencez par −2 pour baisser la chanson d’un ton entier.

Chaque pas correspond à un demi-ton. De do à ré, il faut +2 ; de do vers si en descendant, −1. Un changement de +12 monte chaque note d’une octave. Le son de référence montre comment une note de 440 Hz changerait avec le réglage choisi. Il ne mesure pas la tonalité du fichier.

## Le tempo reste-t-il identique ?

L’outil multiplie les fréquences par `2^(n/12)`, où `n` est le décalage en demi-tons. À −12, un son de 440 Hz devient 220 Hz. L’outil compense le changement de vitesse en étirant ou comprimant l’audio dans le temps. Le rythme conserve approximativement le tempo original et la durée peut varier légèrement.

L’effet s’applique à tout le mixage, voix et batterie comprises. Un décalage important peut modifier le caractère d’une voix ou estomper les attaques franches. Pour s’exercer plus lentement à la hauteur d’origine, utilisez le [modificateur de vitesse audio](/fr/tools/audio-speed-changer/).

## Que puis-je télécharger ?

Le navigateur traite localement la première piste audio et exporte un WAV PCM 16 bits à 48 kHz avec deux canaux au maximum. La sortie est limitée à 10 minutes. Pour une chanson plus longue, [découpez d’abord le passage voulu](/fr/tools/audio-trimmer-merger/). Pour un fichier MIDI, utilisez le [transposeur MIDI](/fr/tools/midi-transposer/) afin de modifier directement les notes.
