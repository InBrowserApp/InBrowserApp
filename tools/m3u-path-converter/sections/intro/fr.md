## Corriger les chemins après un déplacement

Une liste M3U contient des emplacements de fichiers. Après copie sur un autre appareil, elle peut pointer vers un lecteur ou un dossier qui n’existe plus. Ouvrez-la ici, choisissez le séparateur du nouveau lecteur et vérifiez les chemins modifiés avant d’enregistrer le fichier `.m3u8` en UTF-8. Gardez l’original jusqu’à ce que vous ayez testé la nouvelle copie.

Par exemple, une liste Windows contient `D:\Audio\Field\Rain.flac`. Indiquez `D:\Audio` comme dossier d’origine, `/mnt/audio` comme nouveau dossier et `/` comme séparateur. La nouvelle entrée est `/mnt/audio/Field/Rain.flac`. Une entrée sous `D:\AudioBooks` reste inchangée, car le nom du dossier doit correspondre entièrement.

## Rendre une liste M3U portable

Pour placer la liste dans le dossier racine de la bibliothèque, saisissez uniquement le dossier d’origine. Avec des barres obliques, l’exemple devient `./Field/Rain.flac`. Enregistrez la liste à côté du dossier `Field`. Vous pouvez ensuite déplacer toute l’arborescence ensemble si le lecteur résout les chemins relatifs depuis l’emplacement de la liste.

Si les deux champs de dossier sont vides, le convertisseur change les séparateurs de tous les chemins locaux. Changer les barres obliques ne suffit pas à associer une lettre de lecteur Windows à un point de montage Linux. La correspondance des dossiers tient compte des majuscules et traite les deux types de barre comme séparateurs. Le convertisseur ne résout pas `..` et ne vérifie pas l’existence des fichiers.

## Que conserve le fichier ?

Le convertisseur conserve les commentaires, les informations de titre `#EXTINF`, les lignes vides, les doublons et l’ordre des entrées. Les URL, y compris les adresses `file://`, restent inchangées. Les manifestes de streaming HLS sont exclus. Aucun titre n’est copié, lu ou récupéré.

Si un ancien fichier M3U utilise un jeu de caractères hérité, enregistrez-le d’abord en UTF-8 avec le [convertisseur d’encodage](/fr/tools/text-encoding-converter/). Pour vérifier la nouvelle organisation, comparez le résultat aux chemins relatifs du [générateur de liste de fichiers](/fr/tools/file-list-generator/).
