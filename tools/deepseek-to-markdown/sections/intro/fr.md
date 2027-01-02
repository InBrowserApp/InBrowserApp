## Comment convertir un export DeepSeek en Markdown

Ouvrez l’archive ZIP obtenue en exportant vos données DeepSeek. Vous pouvez aussi ouvrir les fichiers JSON un par un. Dans les exports récents, choisissez une conversation dans `chat_sessions`. Le fichier `chat_session_index.json` contient la liste des conversations sans les messages. Pour les anciens exports, choisissez `conversations.json`.

Faites une recherche par titre et sélectionnez une conversation pour afficher son contenu Markdown en texte brut. Copiez le texte ou enregistrez un fichier **.md**. Le bouton ZIP télécharge **toutes les conversations lisibles**, même pendant une recherche. Les noms de fichiers sont numérotés pour distinguer les notes qui portent le même titre.

## Quelles réponses figurent dans la note ?

La note commence par le titre de la conversation. Des intertitres distinguent ensuite vos questions des réponses de DeepSeek. Les listes et les délimiteurs des blocs de code d’origine sont conservés. Les blocs de réflexion, les résultats de recherche sur le Web, les appels d’outils et les pièces jointes sont exclus.

Si vous avez demandé deux versions d’un itinéraire, seule la branche sélectionnée dans l’export figure dans la note. Le convertisseur remonte de message en message à partir de `current_message_id` ou de `current_node` en suivant les liens vers les messages parents. En l’absence de sélection, il faut qu’un seul parcours soit possible. Il ignore les chaînes ambiguës ou incomplètes et les conversations sans texte lisible. Conservez l’archive d’origine pour retrouver les autres réponses et les fichiers.

## Limites et confidentialité

Tout se passe dans votre navigateur. Chaque fichier JSON peut atteindre 64 MiB, dans la limite de 256 MiB de données JSON et de 10 000 conversations au total. Si le ZIP contient une autre archive, utilisez la [visionneuse d’archives](../archive-viewer/) pour retrouver les fichiers de conversation.

L’aperçu ne charge ni les images distantes ni les liens externes. Vérifiez les données sensibles et les références externes avant de partager une note ou de l’ouvrir dans une autre application. Pour obtenir une version imprimable, utilisez le [convertisseur Markdown en PDF](../markdown-to-pdf-converter/).
