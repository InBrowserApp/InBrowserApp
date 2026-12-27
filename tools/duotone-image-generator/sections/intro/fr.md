## Créer une photo en bichromie

Choisissez une image fixe PNG, JPEG ou WebP, ou essayez l’exemple. Choisissez une paire de couleurs puis réglez les **Ombres** et les **Hautes lumières**. Utilisez **Inverser les couleurs** pour placer la couleur claire dans les ombres. Comparez à l’original et téléchargez le PNG aux dimensions d’origine en pixels.

Pour une affiche ou un en-tête, essayez des ombres violet foncé et des hautes lumières jaune chaud. Pour une teinte plus subtile, réduisez l’intensité pour laisser apparaître une partie des couleurs d’origine. Prélevez les couleurs d’un logo avec l’[extracteur de palette](/fr/tools/image-palette-extractor/).

## Associer les deux couleurs à la luminosité

À pleine intensité, le noir correspond à la couleur des ombres et le blanc à celle des hautes lumières. Chaque pixel intermédiaire reçoit un mélange. Le filtre pondère les canaux rouge, vert et bleu par 0,299, 0,587 et 0,114 pour estimer la luminosité. Avec des extrémités noire et blanche, un pixel rouge pur devient gris avec une valeur RVB de 76 par canal.

Si la photo paraît plate, choisissez des couleurs plus éloignées en luminosité ou [ajustez d’abord le contraste](/fr/tools/image-brightness-contrast/). Deux couleurs de luminosité proche peuvent masquer des détails même si leurs teintes diffèrent beaucoup.

## Le PNG ne contient-il que deux couleurs ?

Une bichromie numérique contient des nuances intermédiaires qui préservent les dégradés de la peau, des nuages et des ombres. Pour un motif de points noirs et blancs, essayez le [tramage d’image](/fr/tools/image-dithering/). Le PNG contient des pixels RVB avec la transparence d’origine et ne comprend pas de plaques de tons directs séparées pour une impression à deux encres.

Le traitement reste dans ce navigateur. L’éditeur accepte les images fixes jusqu’à 64 Mio et 12 mégapixels, avec un maximum de 8 192 pixels par côté.
