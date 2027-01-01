## Comment calculer les dimensions d’un polygone régulier

Un polygone régulier a des côtés de même longueur et des angles intérieurs égaux. Saisissez le nombre de côtés et choisissez la mesure connue. Pour une aire en centimètres carrés, sélectionnez cm comme unité de longueur. Pour un contour irrégulier sur une carte, utilisez le [calculateur d’aire et de périmètre de polygones](/fr/tools/polygon-area-perimeter-calculator/).

## Quel rayon utiliser ?

L’apothème **r** relie le centre au milieu d’un côté et lui est perpendiculaire. Le rayon du cercle circonscrit **R** relie le centre à un sommet. Si tous les sommets se trouvent sur un même cercle, utilisez le [rayon de ce cercle](/fr/tools/circle-calculator/) comme valeur de **R**.

Si le nombre de côtés est pair, la distance entre deux côtés opposés vaut **2r** et celle entre deux sommets opposés vaut **2R**. Si le nombre est impair, chaque sommet fait face à un côté. La distance entre ce sommet et le côté opposé en passant par le centre vaut **R + r**.

## Aire et périmètre à partir d’un côté

En reliant le centre à chaque sommet, on obtient **n** triangles identiques. Pour un côté de longueur **s**, le périmètre vaut `P = n × s` et l’aire totale vaut `A = P × r / 2`. En partageant l’un des triangles en deux parties égales, on obtient `r = s / (2 tan(180° / n))` et `R = s / (2 sin(180° / n))`.

Pour un hexagone régulier de 10 cm de côté, le périmètre vaut 60 cm, l’apothème mesure environ 8,66 cm et le rayon du cercle circonscrit mesure 10 cm. L’aire est d’environ 259,81 cm².

## À quel angle couper les pièces d’un cadre plat ?

À chaque sommet, on tourne de `360° / n`. Soustrayez cet angle extérieur de 180° pour obtenir l’angle intérieur. Pour deux coupes d’onglet identiques, divisez l’angle extérieur par deux. Le résultat donne le réglage de la scie à partir de la coupe d’équerre. Pour un hexagone, l’angle intérieur vaut 120°, l’angle extérieur 60° et le réglage à chaque extrémité 30°. Vérifiez la plage de réglage de la scie et testez l’assemblage sur des chutes avant de couper les pièces du cadre.
