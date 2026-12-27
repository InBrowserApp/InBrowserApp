## Mesurer une courbe sans trouver son centre

Marquez deux points sur un même bord circulaire. Mesurez la distance en ligne droite entre eux pour obtenir la **longueur de la corde** c. Placez une règle le long de la corde et mesurez perpendiculairement de son milieu jusqu’à la courbe. Cette distance est la **flèche**, ou hauteur de l’arc h.

Utilisez la même unité pour les deux mesures. Un ruban posé le long du bord courbe mesure la longueur de l’arc, qui figure parmi les résultats. Pour un rail courbe, prenez les deux mesures sur le bord intérieur si vous souhaitez obtenir le rayon intérieur.

## Rayon à partir de la corde et de la hauteur

La perpendiculaire issue du centre du cercle coupe la corde en son milieu. Le théorème de Pythagore donne `(c/2)² + (R − h)² = R²`. En isolant le rayon, on obtient `R = c²/(8h) + h/2`.

Pour une ouverture de 800 mm de large et une flèche de 100 mm, le rayon vaut `800²/(8 × 100) + 100/2 = 850 mm`. Le diamètre est de 1 700 mm. Pour tracer cet arc, marquez son centre 750 mm sous le milieu de la corde. Utilisez le [calculateur de cercle](../circle-calculator/) pour obtenir la circonférence complète ou l’aire du disque.

## Quel arc montre le schéma ?

Si h est inférieur à la moitié de la corde, l’arc mesuré est le **petit arc**, le plus court. À la moitié de la corde, il forme un demi-cercle. Une hauteur supérieure sélectionne le **grand arc**. Pour une corde de 8 cm, des hauteurs de 2 cm et de 8 cm donnent toutes deux un rayon de 5 cm. Mesurées de part et d’autre de la corde, elles décrivent des portions opposées du même cercle.

L’angle au centre en radians est `θ = 4 atan(2h/c)`. Le calculateur affiche des degrés. La longueur de l’arc est `Rθ` et l’aire colorée délimitée par la corde et l’arc est `R²(θ − sin θ)/2`. Utilisez des radians dans les deux formules.

Pour un arc peu bombé, une petite erreur sur la hauteur peut modifier fortement le rayon. Essayez une corde plus longue et répétez la mesure à un autre endroit. Si les résultats diffèrent, vérifiez les mesures et assurez-vous que la courbe est bien circulaire. Une ellipse ou une courbe libre peut avoir un rayon variable.
