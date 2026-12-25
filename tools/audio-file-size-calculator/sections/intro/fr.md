## Quel espace occupe une heure d’audio ?

Une heure de PCM stéréo à 48 kHz et 24 bits occupe **1036,8 MB** de données audio. À un débit total de 128 kbps, une heure de MP3 occupe environ **57,6 MB**. Pour préparer une session, sélectionnez **Durée d’enregistrement** et indiquez l’espace libre sur l’enregistreur ou la carte mémoire.

## Comment calculer la taille d’un fichier WAV ?

Pour le PCM non compressé, multipliez le nombre d’échantillons par seconde par le nombre de bits stockés par échantillon et par le nombre de canaux. Multipliez par la durée en secondes et divisez par huit pour convertir les bits en octets.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` octets

Comptez tous les canaux enregistrés. Quatre microphones mono et un mixage stéréo séparé représentent six canaux. Si l’enregistreur stocke 24 bits utiles dans un conteneur de 32 bits, choisissez 32. Vérifiez l’encodage d’un fichier d’exemple avec la [visionneuse d’informations multimédias](/fr/tools/media-info-viewer/).

## Combien de temps puis-je enregistrer ?

Divisez les octets disponibles par les octets par seconde. Un GB décimal vaut 1000 MB, tandis qu’un GiB vaut 1024 MiB. Un MiB contient 1048576 octets. À 128 kbps, 1 GB permet environ **17 heures et 21 minutes** d’enregistrement, hors données supplémentaires. Vérifiez les limites de taille de fichier et de session de l’enregistreur et gardez de la place pour les métadonnées.

Pour MP3, AAC ou Opus, utilisez le débit binaire total de tous les canaux. À débit variable, la moyenne dépend du son. La taille du FLAC varie aussi selon le contenu. Utilisez la moyenne d’un enregistrement similaire pour estimer sa taille.
