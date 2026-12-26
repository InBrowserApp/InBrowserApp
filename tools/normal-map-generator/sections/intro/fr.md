## Transformer une carte de hauteur en carte de normales

Choisissez une image fixe PNG, JPEG ou WebP ou chargez l’exemple de carreaux en relief. Privilégiez une carte de hauteur en niveaux de gris où les parties hautes sont claires. Si une rainure paraît saillante au rendu, inversez le relief. Réglez l’intensité et vérifiez le résultat en taille réelle avant de télécharger le PNG.

Une carte de normales modifie l’éclairage de la surface sans ajouter de géométrie. Les joints d’un mur de briques peuvent sembler creux, mais sa silhouette reste la même. Pour une photo couleur, la luminosité détermine la hauteur. Peinture, ombres et reflets peuvent créer des reliefs indésirables.

## OpenGL ou DirectX ?

Choisissez **OpenGL (+Y)** si le sens positif du canal vert pointe vers le haut, comme dans Godot, ou **DirectX (−Y)** s’il pointe vers le bas. Si l’éclairage semble inversé verticalement, changez de format ou inversez le vert à l’importation. Les deux opérations s’annulent. Importez le PNG comme carte de normales ou comme données non colorimétriques pour que le moteur lise les canaux comme des directions.

## Couleurs et traitement des bords

Un filtre de Sobel mesure les pentes sur 3 × 3 pixels. L’intensité module ces pentes avant la normalisation du vecteur. Le rouge, le vert et le bleu codent X, Y et Z dans l’espace tangent. Les zones planes sont bleu violet, de valeurs RVB `128, 128, 255`. Le navigateur lit 8 bits par canal et traite les transparences comme sur fond noir. Le PNG exporté est opaque et conserve les dimensions d’origine.

Si la texture se répète déjà sans raccord visible, reliez les bords pour échantillonner le côté opposé. Sinon, le filtre répète le pixel de bord le plus proche. Réglez au préalable la [luminosité et le contraste](../image-brightness-contrast/) ou inspectez les textures GPU avec la [visionneuse DDS et KTX2](../dds-ktx2-viewer/).
