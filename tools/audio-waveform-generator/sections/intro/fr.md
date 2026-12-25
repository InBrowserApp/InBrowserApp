## Créer une image de la forme d’onde d’un extrait audio

Choisissez un enregistrement ou essayez le carillon proposé. Le style **Plein** détaille le contour de l’onde. Le style **Barres** donne un dessin plus simple à petite échelle. Réglez les dimensions de l’image et la couleur de l’onde. Gardez le fond transparent pour superposer l’onde à une photo ou désactivez la transparence pour choisir une couleur de fond.

Par exemple, enregistrez quelques mots avec l’[enregistreur audio](/tools/audio-recorder/). Utilisez l’[outil de découpage audio](/tools/audio-trimmer-merger/) pour retirer les longs silences au début et à la fin afin que le message occupe toute la largeur. Exportez un PNG au format panoramique pour une diapositive ou un SVG vectoriel pour imprimer une carte.

## Que représente la forme d’onde ?

Le temps s’écoule de gauche à droite. Pour chaque intervalle, l’outil retient la plus grande valeur absolue parmi les échantillons de tous les canaux. Le pic le plus haut détermine l’échelle de l’image entière. La courbe est symétrique par rapport à la ligne centrale. Les deux moitiés montrent donc les mêmes pics. Un son faible peut atteindre la même hauteur à l’image qu’un son fort.

Les trois notes du carillon donnent trois groupes de pics qui s’atténuent progressivement. Un bref clic peut aussi produire un pic élevé. Pour identifier les fréquences présentes, utilisez le [spectrogramme audio](/tools/audio-spectrogram/).

## PNG ou SVG ?

Le PNG a des dimensions fixes en pixels et convient à la plupart des éditeurs. Le SVG reste net à l’agrandissement. Le damier indique la transparence uniquement dans l’aperçu. Aucun des deux fichiers ne contient de son à écouter.

Le traitement se fait dans votre navigateur. Utilisez un fichier mono ou stéréo de 5 minutes et 64 Mio maximum. Les formats pris en charge dépendent du navigateur. Si un enregistrement ne s’ouvre pas, essayez de le convertir en WAV avec le [convertisseur audio](/tools/audio-converter/).
