## Convertir un export Claude en Markdown

Dans Claude sur le Web ou sur ordinateur, ouvrez **Paramètres → Confidentialité** et demandez un export de données. Téléchargez le ZIP reçu par e-mail lorsqu’il est prêt. Ouvrez ce ZIP ici, ou extrayez-le et sélectionnez uniquement `conversations.json`. Les journaux de session Claude Code et les liens de chat partagé utilisent un autre format.

Si vous obtenez uniquement `manifest.json`, suivez les liens de ce fichier pour télécharger les archives ZIP. Ouvrez-les une par une et décompressez chaque lot de notes dans un dossier distinct pour éviter d’écraser des fichiers du même nom.

Recherchez un titre, choisissez une conversation et copiez son Markdown ou enregistrez un fichier **.md**. Le ZIP téléchargé contient toutes les conversations lisibles, même si une recherche est active. Les noms de fichiers numérotés distinguent les chats de même titre. Pour Obsidian, extrayez le ZIP dans un dossier de votre coffre.

## Que contient chaque note ?

Une conversation intitulée « Plan du jardin » commence par `# Plan du jardin`. Vos messages et les réponses de Claude apparaissent sous des titres distincts, dans l’ordre de l’export. Les listes, sauts de ligne et blocs de code du texte sont conservés. Plusieurs versions d’une réponse peuvent apparaître ensemble ; le convertisseur ne reconstitue pas une branche sélectionnée.

Les blocs de texte priment sur l’ancien champ de texte brut pour éviter les doublons. Les conversations sans messages lisibles sont ignorées. Conservez l’export original si vous avez besoin des pièces jointes, images, activités des outils ou autres données hors transcription.

## Confidentialité et limites des fichiers

Le traitement reste dans ce navigateur. L’aperçu affiche le Markdown en texte brut sans charger les images liées. Une autre application peut suivre les liens externes ou afficher le HTML intégré. Vérifiez les informations privées et les liens avant d’importer ou de partager une note.

La limite est de **64 MiB pour le JSON décompressé** et de **10 000 conversations**. Utilisez le [visualiseur d’archives](../archive-viewer/) pour trouver le JSON si nécessaire. Pour un export OpenAI, utilisez [ChatGPT vers Markdown](../chatgpt-to-markdown/). Pour imprimer une note, essayez [Markdown en PDF](../markdown-to-pdf-converter/).
