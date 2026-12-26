## Convertir l’historique ChatGPT en Markdown

Demandez un export de données dans ChatGPT via **Paramètres → Contrôles des données → Exporter les données**. Téléchargez l’archive depuis l’e-mail lorsqu’elle est prête. Ouvrez le ZIP ici ou extrayez-le et sélectionnez `conversations.json`. Si l’export est réparti entre des fichiers comme `conversations-000.json` et `conversations-001.json`, sélectionnez les fichiers JSON ensemble.

Recherchez une conversation par titre. Copiez son Markdown ou enregistrez un fichier **.md** individuel. Le ZIP téléchargé contient **toutes les conversations lisibles** des fichiers ouverts, même si une recherche est active. Chaque note porte un numéro dans son nom de fichier pour distinguer les discussions de même titre.

## Contenu des notes

Chaque note commence par le titre de la conversation, suivi de titres pour vos messages et les réponses de ChatGPT. Les listes, liens et blocs de code délimités en Markdown sont conservés dans le texte. L’aperçu affiche du texte brut pour éviter le chargement des liens et des images intégrées. Vérifiez les contenus sensibles et les liens externes avant d’ouvrir une note dans une autre application ou de la partager.

Modifier une question ou régénérer une réponse peut créer plusieurs branches. Par exemple, si vous avez demandé deux versions d’un itinéraire, la note suit la branche sélectionnée lors de l’export. Elle ne combine pas les deux versions. Si le message actif manque, le convertisseur accepte un chemin unique et non ambigu. Les chaînes rompues, les discussions ambiguës et les conversations sans texte visible sont comptées comme ignorées.

## Limites de l’export

Le convertisseur lit le texte de l’utilisateur et de l’assistant. Il omet les messages masqués, les appels d’outils, les pièces jointes et les données d’image. Certains marqueurs de citation ChatGPT peuvent subsister sous forme de texte. Conservez l’archive originale si vous avez besoin des fichiers ou des réponses alternatives.

Chaque fichier JSON peut atteindre 64 MiB, avec 256 MiB de JSON de conversations et 10 000 conversations par lot. Pour un ZIP contenant un autre ZIP, utilisez d’abord la [visionneuse d’archives](../archive-viewer/) pour trouver les fichiers de conversations. Pour imprimer une note enregistrée, ouvrez-la dans le [convertisseur Markdown vers PDF](../markdown-to-pdf-converter/).
