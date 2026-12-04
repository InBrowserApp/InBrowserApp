## Ouvrir une vidéo et des sous-titres stylisés

Choisissez une vidéo et un fichier `.ass` ou `.ssa` correspondant, ou faites-les glisser dans l’aperçu. La lecture utilise le lecteur intégré à votre navigateur : les formats et codecs pris en charge dépendent donc de celui-ci. **Essayer un exemple** ouvre un court extrait de la bande-annonce de Big Buck Bunny avec une piste de sous-titres d’exemple. Vos propres fichiers restent dans votre navigateur.

## Vérifier la synchronisation, le positionnement et les effets

Lancez la vidéo ou déplacez-vous sur la barre de lecture pour voir les sous-titres à un moment précis. L’aperçu utilise libass pour afficher les styles Advanced SubStation Alpha et SubStation Alpha, notamment l’alignement, la position, le contour, l’ombre, le mouvement et les fondus. Vérifiez la lisibilité du texte dans les zones claires et sombres de l’image. [Guide du format ASS](https://github.com/libass/libass/wiki/ASS-File-Format-Guide)

## Utiliser les polices du fichier de sous-titres

Sélectionnez **Ajouter des polices** pour ouvrir les fichiers locaux `.ttf`, `.otf`, `.woff` ou `.woff2` utilisés par les sous-titres. Le moteur de rendu peut aussi utiliser les polices incorporées dans le fichier de sous-titres. Si la police demandée n’est pas disponible, une police de substitution est utilisée, ce qui peut modifier les retours à la ligne et le placement. Si des sous-titres anciens affichent des caractères illisibles, modifiez l’**Encodage des sous-titres** pour qu’il corresponde au fichier d’origine. [Gestion des polices dans JASSUB](https://github.com/ThaUnknown/jassub#understanding-font-management)
