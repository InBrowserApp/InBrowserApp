## Comment créer une texture raccordable à partir d’une photo

Choisissez un gros plan de pierre, de sable, d’herbe ou de papier avec un éclairage uniforme. Alternez entre **Original** et **Répétée** pour comparer une répétition 3 × 3 avant et après la fusion. Examinez les raccords où quatre coins se rejoignent. Utilisez **Tuile unique** pour vérifier l’image à télécharger.

Commencez avec un chevauchement de 20 %. Augmentez-le si une ligne droite reste visible. Réduisez-le si des détails apparaissent en double. L’outil fusionne les bords opposés horizontalement et verticalement, transparence comprise. Il ne peut pas aligner des rangées de briques, supprimer une ombre marquée ou masquer un objet distinctif qui se répète dans chaque tuile. [Recadrez l’image](../image-cropper/) au préalable pour exclure ces éléments.

## Pourquoi le PNG est-il plus petit que mon image ?

Le chevauchement utilise deux fois une partie de la photo. Pour une photo de **1000 × 600 px** à 20 %, les bords gauche et droit partagent une bande de 200 px et les bords supérieur et inférieur une bande de 120 px. La tuile obtenue mesure **800 × 480 px**. Chaque chevauchement est arrondi au pixel entier avec un minimum de trois pixels.

## Utiliser votre texture répétable

Le téléchargement contient une seule tuile PNG quel que soit le mode d’aperçu. Pour un arrière-plan web, définissez `background-repeat: repeat` en CSS. Pour un matériau 3D, activez la répétition sur les deux axes. Pour une texture de hauteur en niveaux de gris, le [générateur de carte normale](../normal-map-generator/) peut prendre en compte les bords opposés lors du calcul des détails de surface.
