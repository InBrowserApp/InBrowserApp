## Exporter vos messages Discord vers un tableur

Demandez vos données dans **Données et confidentialité** sur Discord en incluant les messages. Téléchargez le ZIP depuis le courriel de Discord. Le [guide Discord](https://support.discord.com/hc/fr/articles/360004957991) explique la demande et les dossiers. Choisissez le ZIP ou ouvrez le `messages.json` d’un salon. Vérifiez l’aperçu et téléchargez le CSV UTF-8. Les fichiers sont lus dans le navigateur ; le convertisseur ne se connecte pas à Discord et n’ouvre pas les liens des pièces jointes.

## Contenu de chaque ligne CSV

Le pack contient vos messages envoyés sur les serveurs, dans les groupes et en privé, mais pas les messages supprimés ni les réponses des autres. Les dates, textes et retours à la ligne sont conservés ; les liens des pièces jointes peuvent expirer. `Messages/c123456789012345678/messages.json` fournit l’ID de salon `123456789012345678` ; un JSON isolé laisse ce champ vide. Importez les deux colonnes d’ID comme **texte** dans Excel ou Google Sheets pour éviter les arrondis. Une apostrophe protège les cellules commençant par des caractères de formule.

## Limites et confidentialité

Utilisez le format JSON actuel ; les anciens packs ne contenant que des transcriptions CSV ne sont pas pris en charge. Limites : 512 MiB par ZIP ou au total, 32 MiB par fichier de messages et 500 000 messages. Le CSV peut contenir des conversations privées et des liens. Vérifiez-le dans l’[éditeur CSV](../csv-editor/) ou [masquez des colonnes](../csv-column-redactor/) avant de le partager.
