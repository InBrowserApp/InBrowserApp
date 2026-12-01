## Extraire les images d’un GIF, APNG ou WebP animé

Ouvrez une animation et utilisez le numéro d’image ou les boutons fléchés pour examiner les images une par une. L’aperçu montre chaque image complète telle qu’elle apparaît à la lecture, y compris les parties héritées des images précédentes. Téléchargez l’image sélectionnée en PNG avec les dimensions de l’animation et la transparence d’origine.

## Enregistrer toutes les images et leur durée d’affichage

Choisissez **Télécharger toutes les images en ZIP** pour enregistrer une suite de PNG numérotés. Le ZIP contient le fichier `timing.csv`, qui indique le nom de chaque PNG et la durée inscrite dans le fichier d’animation, en millisecondes. Certaines visionneuses affichent les images très brèves plus longtemps que la durée indiquée. Par exemple, 100 ms correspondent à un dixième de seconde. Utilisez ces durées si vous devez recréer une animation dont les images s’affichent plus ou moins longtemps.

## Comment l’outil reconstitue-t-il les images ?

Certains formats enregistrent uniquement la partie de l’image qui change. L’outil applique ces changements pour reconstituer chaque image complète. Un APNG peut aussi inclure une image fixe destinée aux anciennes visionneuses. Le ZIP contient les images de l’animation dans l’ordre de lecture. Vos fichiers sont traités localement dans votre navigateur.
