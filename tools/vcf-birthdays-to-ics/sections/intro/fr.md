## Créez un calendrier des anniversaires à partir de vos contacts

Exportez votre carnet d’adresses au format **vCard (.vcf)**. Ouvrez le fichier ici pour consulter les anniversaires classés par mois et par jour. Décochez les personnes à exclure, puis téléchargez le fichier ICS. Chaque contact sélectionné donne lieu à un événement annuel qui dure toute la journée sans bloquer vos disponibilités.

Par exemple, si Alex fête son anniversaire le 5 mars, l’événement aura lieu le 5 mars de chaque année. Le calendrier reprend le nom affiché sur la fiche du contact ainsi que le jour et le mois de naissance. Il exclut l’année de naissance, l’âge, les numéros de téléphone, les adresses e-mail et les notes.

## Quelles dates de naissance sont reconnues ?

Le convertisseur lit le premier champ **BDAY** de chaque contact. Il accepte les dates comme `1990-03-05` et `19900305`, ainsi que les dates sans année comme `--0305` ou `--03-05`. Si le nom à afficher manque, le convertisseur utilise le prénom et le nom de famille. Il ignore les contacts sans nom ou sans date de naissance exploitable. Les fiches en double restent distinctes.

La série commence l’année en cours. Pour le 29 février, elle commence la première année bissextile à compter de l’année en cours et ne se répète que les années bissextiles. La date n’est décalée ni au 28 février ni au 1er mars.

## Importez les anniversaires dans votre calendrier

Importez le fichier téléchargé dans Google Agenda, Calendrier d’Apple ou Outlook. Un calendrier réservé aux anniversaires vous permettra de remplacer la liste plus facilement. Une deuxième importation risque de créer des doublons. Les notifications dépendent des réglages de votre calendrier.

Le calendrier reflète vos contacts au moment de la conversion. Les modifications ultérieures des contacts ne le mettent pas à jour. Vous pouvez consulter le fichier dans la [visionneuse de calendriers ICS](../ics-calendar-viewer/) ou [fusionner des fichiers VCF](../vcf-merger/) avant la conversion.
