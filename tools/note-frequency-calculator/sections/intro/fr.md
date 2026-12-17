## Trouver la fréquence d’une note

Saisissez un nom de note, une fréquence en hertz ou un numéro de note MIDI. Les deux autres champs se mettent à jour pendant la saisie. Utilisez les lettres A à G suivies d’un numéro d’octave. Pour une touche noire du piano, vous pouvez saisir un dièse ou un bémol. Par exemple, `F#4` et `Gb4` ont la même hauteur en tempérament égal.

En notation internationale, `C`, `D`, `E`, `F`, `G`, `A` et `B` correspondent à do, ré, mi, fa, sol, la et si.

Avec A4 réglé à 440 Hz, le do central est `C4`, la note MIDI 60, à environ 261.626 Hz. Certains logiciels musicaux nomment le do central C3 ou C5. Utilisez le numéro MIDI 60 pour comparer la même touche entre logiciels.

## Que signifie l’écart en cents ?

Saisissez 445 Hz avec A4 à 440 Hz. La note la plus proche est A4 et la fréquence saisie est environ 19.56 cents plus haute. Une valeur négative indique qu’elle est plus basse que la note. Un demi-ton comprend 100 cents.

Réglez la référence A4 entre 400 et 480 Hz selon votre instrument ou votre session. La dernière valeur modifiée reste fixe pendant que les autres s’ajustent. Pour mesurer un son avec un microphone, utilisez l’[accordeur chromatique](/fr/tools/chromatic-tuner/).

## Conversion des numéros MIDI en hertz

Dans le tempérament égal à douze sons, monter de 12 demi-tons double la fréquence. Pour le numéro MIDI n, la fréquence en hertz est `A4 × 2^((n − 69) / 12)`, où A4 est la fréquence de référence. MIDI 69 correspond à A4 et MIDI 81 à A5.

Pour une fréquence f, le calcul inverse est `69 + 12 × log₂(f / A4)`. L’entier le plus proche donne la note. La fraction de demi-ton restante multipliée par 100 donne l’écart signé en cents. Ce calculateur accepte les hauteurs dont le numéro MIDI le plus proche est compris entre 0 et 127, de C−1 à G9.
