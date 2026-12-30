## Combiner les canaux Slack dans un tableur

Ouvrez un ZIP d’export d’espace de travail Slack pour combiner les fichiers JSON quotidiens comme `general/2024-01-01.json`. Le dossier identifie la conversation. Un dossier de messages directs peut afficher un ID. Seules les conversations incluses dans l’export sont disponibles.

Vous pouvez aussi sélectionner ensemble les fichiers JSON quotidiens. Incluez `users.json` ou `org_users.json` du même espace de travail pour rechercher les noms des expéditeurs. Sans dossier, la colonne du canal utilise l’ID du canal du message s’il existe, sinon elle reste vide. Sans profil correspondant, vérifiez l’ID de l’expéditeur.

## Trouver les réponses dans un fil

Chaque ligne représente un message. Filtrez par canal et comparez le `thread_ts` d’une réponse au `ts` du message parent. Par exemple, une réponse dont le `thread_ts` est `1704067200.000100` appartient au message portant cet horodatage dans le même canal. Importez les deux colonnes comme texte dans Excel pour conserver tous les chiffres. La colonne d’heure lisible utilise UTC.

Le CSV conserve le texte exporté, y compris les codes de mention Slack, et les noms de fichiers présents. Les publications de bots et partages de fichiers sont inclus. Les événements administratifs, enregistrements de modification et suppression, sous-types non pris en charge et entrées mal formées sont comptés comme omis. Les mises en page enrichies et réactions ne sont pas reconstruites. Les lignes suivent l’ordre des fichiers. Des fichiers chevauchants peuvent répéter des messages.

## Avant de partager le CSV

La conversion s’effectue localement. Les liens et pièces jointes ne sont pas ouverts. Le CSV UTF-8 ajoute une apostrophe avant les formules potentielles de tableur. Vérifiez les informations privées dans les messages et utilisez l’[outil de masquage de colonnes CSV](../csv-column-redactor/) pour supprimer les identifiants. Pour d’autres structures JSON, essayez le [convertisseur JSON en CSV](../json-to-csv-converter/).
