## Regrouper des fichiers de calendrier ICS

Ajoutez un ou plusieurs fichiers `.ics` provenant de Google Agenda, Apple Calendar, Outlook ou d’une autre application de calendrier. Vérifiez le nombre d’entrées de chaque fichier, puis téléchargez un seul ICS fusionné. Si une application a exporté une archive ZIP, décompressez-la avant de sélectionner les fichiers de calendrier qu’elle contient. Essayez l’exemple pour voir comment un événement plus récent remplace une copie provenant d’un export plus ancien.

## Traitement des événements en double et des mises à jour

L’outil identifie un événement par son identifiant de calendrier (UID) et, pour un événement récurrent, par l’identifiant de l’occurrence modifiée. La copie ayant le numéro de révision le plus élevé est conservée. Si les révisions sont égales, la copie dont la date de modification ou l’horodatage est le plus récent l’emporte. En cas d’égalité parfaite, la première copie dans l’ordre des fichiers est conservée. Des événements portant le même titre peuvent rester distincts, et une occurrence modifiée reste séparée de sa série récurrente.

## Préserver les dates et heures du calendrier

Le nouveau calendrier conserve les dates des événements sur toute la journée, les règles de récurrence, les occurrences modifiées, les rappels et les définitions de fuseaux horaires intégrées utilisées par les entrées conservées. Si deux entrées conservées dépendent de définitions contradictoires pour un même fuseau horaire, retirez un fichier en conflit avant le téléchargement. L’outil évite ainsi de modifier l’heure locale d’un événement.

## Importer le calendrier fusionné

Utilisez **Paramètres → Importer et exporter** dans Google Agenda ou **Fichier → Importer** dans Apple Calendar. Pour vérifier d’abord le calendrier fusionné, ouvrez-le dans la [visionneuse de fichiers ICS](../ics-calendar-viewer/). L’outil crée un fichier sur votre appareil et ne modifie pas les calendriers d’origine.
