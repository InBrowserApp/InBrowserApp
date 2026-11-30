## Extraire les pièces jointes d’e-mails enregistrés

Ouvrez un e-mail EML, EMLX ou MSG pour voir ses fichiers intégrés. Téléchargez une pièce jointe ou sélectionnez plusieurs fichiers et créez un ZIP. Tout reste dans votre navigateur ; aucun fichier n’est envoyé et aucun contenu distant n’est chargé.

## Choisir les fichiers dont vous avez besoin

Les pièces jointes ordinaires, les ressources intégrées au message et les e-mails joints portent des libellés distincts. Les ressources intégrées au message ne sont pas sélectionnées par défaut, mais vous pouvez les inclure. Les pièces jointes vides restent des fichiers vides valides. Les noms de téléchargement sont ajustés pour éviter les noms dangereux et les doublons, tandis que les noms d’origine restent visibles.

Les e-mails RFC 822 joints sont téléchargés au format EML. Les messages Outlook joints sont enregistrés sous forme de fichiers MSG autonomes. Les pièces jointes sont téléchargées en tant que fichiers ; leur contenu n’est ni prévisualisé ni exécuté par cet outil.

## Exporter les pièces jointes d’une archive MBOX

Ouvrez un fichier `.mbox` provenant d’un téléchargement Gmail Google Takeout, de Thunderbird ou d’Apple Mail. Si le téléchargement est un ZIP, décompressez d’abord le fichier MBOX. L’outil lit toute la boîte aux lettres et place les fichiers joints à chaque message dans un dossier distinct du ZIP. Le nom du dossier comprend la position et l’objet du message pour distinguer les fichiers de même nom provenant de messages différents.

Le ZIP contient les pièces jointes ordinaires et les e-mails joints. Les ressources intégrées au message, comme les images de signature, restent dans le message d’origine. Le résultat indique le nombre d’e-mails ignorés parce qu’ils n’ont pas pu être lus en entier. Pour vérifier d’abord les messages individuellement, ouvrez l’archive dans la [visionneuse MBOX](../mbox-viewer/).

## E-mails pris en charge et limites

Utilisez un e-mail complet, non chiffré, avec ses pièces jointes intégrées. Les ressources Apple Mail séparées, les fichiers accessibles par un lien externe, les messages incomplets et les pièces jointes illisibles ne peuvent pas être extraits. Un corps d’e-mail illisible n’empêche pas l’extraction si les pièces jointes sont lisibles. L’identité de l’expéditeur, la remise du message et les signatures numériques ne sont pas vérifiées.

La mémoire du navigateur et les formats pris en charge déterminent ce qui peut être traité ; aucune limite fixe de taille de fichier ou de nombre de pièces jointes n’est imposée. Pour lire le message, utilisez la [Visionneuse d’e-mails](/tools/email-viewer/). Pour enregistrer plutôt le corps du message, utilisez le [Convertisseur d’e-mails en HTML / texte](/tools/email-content-export/).
