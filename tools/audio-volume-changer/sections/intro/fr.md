## Comment augmenter ou réduire le volume d’un fichier audio

Choisissez un enregistrement ou essayez l’exemple. Déplacez le curseur ou choisissez un gain en décibels, puis appliquez la modification. Comparez les deux versions au même volume de lecture avant de télécharger. Commencez avec vos enceintes ou votre casque à faible volume.

Pour un mémo vocal discret, essayez **+6 dB**. Pour baisser la musique de fond sous la voix, essayez **−6 dB**. Ces changements doublent ou divisent approximativement par deux l’amplitude du signal, pas la sonie perçue. Le même gain s’applique aux deux canaux stéréo et au bruit de fond éventuel.

## Pourquoi l’amplification a-t-elle été limitée ?

L’outil vérifie l’échantillon de valeur absolue maximale sur les deux canaux. Si la crête est à −3 dBFS et que vous demandez +6 dB, seuls **+3 dB** peuvent être appliqués avant d’atteindre le niveau numérique maximal. Cela évite l’écrêtage des échantillons. Cela ne répare pas une distorsion existante et ne mesure pas les crêtes entre échantillons.

Pour une sonie perçue cohérente entre enregistrements, utilisez le [normalisateur de sonie audio](/fr/tools/audio-loudness-normalizer/). Pour régler les graves ou les aigus séparément, utilisez l’[égaliseur audio](/fr/tools/audio-equalizer/).

## Quels formats utiliser ?

Les formats courants incluent MP3, WAV, FLAC, M4A et OGG, selon votre navigateur. Le traitement reste sur votre appareil. Le téléchargement est un WAV 16 bits à 48 kHz conservant la disposition mono ou stéréo d’origine. Il peut être plus volumineux qu’une source compressée. Pour les enregistrements plus longs, [découpez d’abord l’audio](/fr/tools/audio-trimmer-merger/) à cinq minutes maximum.
