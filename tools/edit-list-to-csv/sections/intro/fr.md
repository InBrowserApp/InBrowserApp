## Préparer une liste de plans pour la postproduction

Choisissez une EDL CMX 3600 ou un fichier FCPXML de Final Cut Pro. Pour une EDL, sélectionnez la cadence d’images du projet qui a servi à l’exporter. Vérifiez l’aperçu et les éventuelles entrées ignorées, puis sélectionnez **Télécharger le CSV** pour transmettre la liste de plans à l’équipe d’étalonnage, de son ou de production. Le fichier est traité dans votre navigateur.

## Lire les points d’entrée et de sortie

Les points d’entrée et de sortie dans la source indiquent quelle portion du média est utilisée. Ceux de la timeline précisent où elle apparaît dans le montage. Le point de sortie se situe juste après la dernière image. La durée est mesurée sur la timeline. Le CSV conserve les codes temporels et les noms de bobine de l’EDL. Pour le FCPXML, il affiche les codes temporels à l’image près quand le temps tombe sur une limite d’image à la cadence déclarée. Il conserve aussi les temps exacts en secondes dans des colonnes distinctes.

## Quels éléments de montage sont inclus ?

Les lignes d’événements CMX 3600 conservent leurs codes de montage. Les projets Final Cut Pro contenant des plans directement liés à des médias sont pris en charge, y compris les plans connectés à un plan pris en charge ou à un blanc. Les plans composés, multicam, synchronisés ou dont la vitesse a été modifiée figurent parmi les entrées ignorées lorsque l’outil ne parvient pas à déterminer leurs médias et leurs temps. Si vous avez un paquet FCPXML, ouvrez le fichier XML qu’il contient. Utilisez la liste de plans avec le projet d’origine pour vérifier les éléments à transmettre.

[Guide Adobe sur l’exportation d’une EDL](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Référence Apple sur les attributs temporels du FCPXML](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
