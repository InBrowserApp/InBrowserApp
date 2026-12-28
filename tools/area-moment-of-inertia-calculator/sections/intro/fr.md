## Dans quel sens placer une poutre rectangulaire ?

Un rectangle plein de 50 mm de largeur et 100 mm de hauteur a une aire de 5 000 mm². Son moment quadratique par rapport à l’axe horizontal vaut environ 4 166 667 mm⁴. En le couchant, l’aire reste identique, mais la valeur par rapport à l’axe horizontal tombe à environ 1 041 667 mm⁴. À matériau identique, la poutre placée sur chant possède une rigidité en flexion quatre fois supérieure autour de cet axe.

Choisissez une section et saisissez ses **dimensions extérieures** dans une même unité. Pour un tube, saisissez l’épaisseur d’une paroi. Pour un profilé en I, utilisez la largeur totale de la semelle et la hauteur totale, semelles comprises. Le dessin montre l’axe x horizontal et l’axe y vertical passant par le centre de gravité.

## Comment calculer Ix et Iy ?

Le moment quadratique pondère chaque petit élément de surface par le carré de sa distance à l’axe. La matière éloignée de l’axe contribue davantage. Cela explique la largeur des semelles des profilés en I. Le résultat s’exprime en unités de longueur à la puissance quatre. Le moment d’inertie de masse décrit la résistance à une accélération angulaire et nécessite des données de masse.

- Pour une largeur b et une hauteur h, un rectangle a `Ix = b h³ / 12` et `Iy = h b³ / 12`.
- Pour un diamètre D, un disque plein a `Ix = Iy = π D⁴ / 64`.
- Pour un tube, soustrayez l’ouverture centrée de la forme extérieure. Soustrayez deux fois l’épaisseur de paroi de chaque dimension extérieure pour trouver l’ouverture.
- Pour une section en I symétrique, soustrayez les deux ouvertures latérales du rectangle englobant en tenant compte de leur distance à l’axe y.

## Que représente le module de flexion ?

Divisez le moment quadratique par la distance à la fibre la plus éloignée. Pour ces sections symétriques, `Sx = 2 Ix / h` et `Sy = 2 Iy / b`. Pour un cercle, utilisez le diamètre pour les deux dimensions. En flexion élastique simple autour d’un axe principal, la valeur absolue de la contrainte maximale de flexion est `|M| / S`. Un moment en N·mm divisé par un module en mm³ donne des N/mm², équivalents à des MPa.

Utilisez le [calculateur de réactions de poutre](../beam-reaction-calculator/) pour déterminer les forces d’appui avant de calculer les moments fléchissants. Pour les profilés laminés réels, vérifiez les rayons et congés dans les tableaux du fabricant. La géométrie seule ne permet pas de déterminer une charge admissible.
