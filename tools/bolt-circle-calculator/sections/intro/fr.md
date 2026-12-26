## Tracer un cercle de perçage

Le diamètre du cercle de perçage (PCD) est le diamètre du cercle passant par les **centres** des trous. Le diamètre extérieur d'une bride peut être bien plus grand. Saisissez le PCD et le nombre de trous régulièrement espacés, puis réglez les coordonnées du centre selon l'origine de votre dessin.

Le premier angle est mesuré de l'axe X positif vers l'axe Y positif. Utilisez 0° pour le trou de droite ou 90° pour celui du haut. Changer le sens de numérotation ne déplace pas le premier trou. Le tableau indique toujours les angles dans le sens antihoraire depuis l'axe X positif.

## Trouver le PCD à partir de trous voisins

Mesurez la distance droite entre deux centres voisins et non l'arc sur le pourtour. Pour des trous de même diamètre, mesurez entre leurs bords extérieurs sur la ligne des centres et soustrayez un diamètre de trou. Cette méthode fonctionne aussi avec un nombre impair de trous.

Pour N trous, le pas angulaire est de 360° / N. La distance entre centres voisins vaut PCD × sin(180° / N). Divisez cette distance par le même sinus pour retrouver le PCD. Six trous espacés de 50 mm donnent un PCD de 100 mm et un pas de 60°.

## Vérifier les coordonnées avant usinage

Pour un angle θ et un rayon R = PCD / 2, ajoutez R × cos(θ) au centre X et R × sin(θ) au centre Y. Dans l'exemple centré en (0; 0), les deux premiers trous à 0° et 60° se trouvent en (50; 0) et environ (25; 43,30127) mm.

Copiez le tableau ou enregistrez-le en CSV. Si un diamètre de trou est renseigné, le DXF contient uniquement les cercles des trous dans les unités choisies. Examinez-le dans la [visionneuse DXF](../dxf-viewer/) et vérifiez l'échelle, les distances aux bords et les dégagements par rapport à votre dessin. Le calculateur ne dimensionne pas les fixations et ne vérifie pas la capacité de charge. Utilisez le [calculateur de cercle](../circle-calculator/) pour le périmètre et l'aire.
