## Exporter les messages Instagram en CSV

Dans l’Espace Comptes, ouvrez **Vos informations et autorisations** et demandez une exportation vers votre appareil pour le profil Instagram souhaité. Sélectionnez les messages, vérifiez la période et choisissez **JSON**. Un téléchargement HTML ne peut pas être converti ici.

Ouvrez le ZIP ou extrayez-le et sélectionnez ensemble les fichiers numérotés d’une conversation. Cherchez un chemin comme `messages/inbox/alex_123/message_1.json`. Incluez `message_2.json` et les parties suivantes si elles existent. Évitez les exports qui se chevauchent, car les doublons sont conservés.

## Que contient chaque ligne ?

Chaque message devient une ligne. Par exemple, `timestamp_ms` de `1704067200000` devient `2024-01-01T00:00:00.000Z`. Triez la colonne UTC pour lire dans l’ordre chronologique. Filtrez par conversation ou fichier source pour séparer les discussions de même titre.

Une photo peut avoir un message vide et un chemin dans la colonne des médias. Les liens partagés et chemins des médias restent du texte. Conservez l’archive d’origine pour les fichiers eux-mêmes. Les enregistrements sans expéditeur ou horodatage utilisable sont comptés séparément. Le convertisseur ne restaure pas les messages supprimés.

## Vérifier l’aperçu avant de partager

Certains exports stockent des octets UTF-8 comme caractères Latin-1. Si vous voyez `cafÃ©` au lieu de `café`, activez la réparation du texte. Désactivez-la pour conserver les chaînes d’origine. Le CSV UTF-8 met les champs entre guillemets et ajoute une apostrophe avant les formules potentielles de tableur.

La conversion s’effectue localement. Supprimez les détails privés avec l’[outil de masquage de colonnes CSV](../csv-column-redactor/) avant de partager. Pour comparer les comptes suivis, utilisez le [comparateur d’abonnements Instagram](../instagram-followers-checker/).
