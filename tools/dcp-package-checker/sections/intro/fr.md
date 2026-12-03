## Vérifier un dossier DCP avant la livraison ou l’importation

Sélectionnez **Choisir un dossier DCP**, puis ouvrez le dossier contenant `ASSETMAP` ou `ASSETMAP.xml`. L’outil utilise l’AssetMap pour associer les identifiants des éléments à leurs chemins. Il lit les listes de colisage (PKL) et les listes de composition (CPL), puis signale les fichiers manquants et les écarts de taille. Les fichiers XML et les tailles sont lus sur votre appareil.

Ouvrez une composition dans la liste pour consulter le titre du programme, sa durée, le nombre de bobines et les langues audio déclarées dans la CPL. La durée est calculée à partir de la cadence indiquée et de la durée de lecture de chaque bobine. Si la liste de composition omet les langues audio, l’outil les indique comme non renseignées.

## Comment consulter un fichier CPL XML seul ?

Sélectionnez **Ouvrir un fichier CPL XML** si vous avez reçu uniquement la liste de composition ou si vous souhaitez consulter les informations du programme. Ouvrez le dossier DCP complet pour suivre les références aux fichiers et comparer leurs tailles. Les manifestes SMPTE et Interop sont pris en charge.

## Pourquoi des éléments peuvent-ils manquer dans un DCP complémentaire ?

Une version complémentaire (VF, Version File) peut faire référence à des éléments d’image, de son ou de sous-titrage stockés dans la version originale correspondante (OV, Original Version). Si on vous a livré une VF, confirmez quelle OV elle requiert et vérifiez que les deux versions sont disponibles pour l’importation sur le serveur de projection. Pour un DCP autonome, transmettez le chemin ou l’identifiant de l’élément manquant à l’expéditeur afin qu’il puisse renvoyer le fichier.

La vérification du dossier porte sur les références des manifestes, la présence des fichiers et les tailles disponibles. Le contrôle des empreintes cryptographiques, des KDM et de la compatibilité de lecture nécessite un vérificateur DCP complet ou un essai d’importation.
