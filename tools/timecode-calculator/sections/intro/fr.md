## Convertir un nombre d’images en code temporel SMPTE

Choisissez la cadence d’images et le mode de numérotation de votre séquence de montage. Dans **Images vers code temporel**, saisissez un nombre d’images, puis copiez le résultat dans un rapport de tournage, une feuille de repérage des sous-titres ou un marqueur de la timeline. Dans **Code temporel vers images**, retrouvez le numéro d’image correspondant à un code temporel. Vous pouvez coller les quatre champs avec leurs séparateurs ou saisir les huit chiffres à la suite.

Le calculateur commence à l’image 0 au début de la journée de code temporel. Les résultats couvrent un cycle de 24 heures. Si votre timeline commence à `01:00:00:00`, convertissez ce code et celui du point recherché dans **Code temporel vers images**, puis soustrayez le nombre d’images de départ pour obtenir le décalage dans la séquence. À 25 i/s, par exemple, `01:00:10:00` se situe 250 images après `01:00:00:00`.

## Code temporel compensé et non compensé à 29,97 i/s

Le code temporel SMPTE identifie une image au moyen de quatre champs indiquant les heures, les minutes, les secondes et les images. Le mode non compensé (NDF) compte tous les numéros et place un deux-points avant le champ des images (`HH:MM:SS:FF`). À 29,97 i/s, la numérotation repose sur une base de 30 images, si bien que le code temporel prend progressivement du retard sur le temps de lecture écoulé.

Le mode compensé (DF ou _drop-frame_) réduit ce décalage. À 29,97 i/s, il saute les numéros `;00` et `;01` au début de chaque minute, sauf aux minutes 00, 10, 20, 30, 40 et 50. À 59,94 i/s, il saute les numéros `;00` à `;03` aux mêmes endroits. Toutes les images de la vidéo sont conservées. Un point-virgule avant le champ des images (`HH:MM:SS;FF`) indique un résultat compensé. [Le guide d’Apple sur le code temporel](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) détaille cette règle de numérotation.

## Exemples de conversion

| Nombre d’images | Cadence et mode | Code temporel SMPTE |
| --------------: | --------------- | ------------------- |
|           1 799 | 29,97 i/s DF    | `00:00:59;29`       |
|           1 800 | 29,97 i/s DF    | `00:01:00;02`       |
|           1 800 | 29,97 i/s NDF   | `00:01:00:00`       |
|          17 982 | 29,97 i/s DF    | `00:10:00;00`       |
|           1 500 | 25 i/s          | `00:01:00:00`       |

Reprenez la cadence et le mode indiqués dans Premiere Pro, Final Cut Pro, DaVinci Resolve ou dans les spécifications de livraison. À 23,976 i/s, le code temporel compte 24 numéros d’image par seconde nominale. Un repère de sous-titre tel que `00:01:00.500` exprime un temps écoulé avec des millisecondes. Vérifiez le format attendu avant de coller la valeur dans un éditeur de sous-titres.
