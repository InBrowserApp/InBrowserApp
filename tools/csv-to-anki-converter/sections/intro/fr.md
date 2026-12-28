## Transformer un tableur en paquet Anki

Copiez deux colonnes depuis Excel ou Google Sheets et collez-les ici. La première devient le recto de chaque carte et la seconde le verso. Vous pouvez aussi ouvrir un fichier CSV ou TSV en UTF-8. Si la première ligne contient les noms de colonnes, sélectionnez l’option pour l’ignorer.

Par exemple, `Capital of Japan?,Tokyo` crée une carte demandant la capitale du Japon et révélant Tokyo. Dans un fichier séparé par des virgules, entourez de guillemets doubles un champ contenant une virgule, comme dans `"Paris, France",Europe`. Pour inclure un saut de ligne dans un champ, mettez tout le champ entre guillemets. Vérifiez l’aperçu avant de télécharger.

## Importer le fichier .apkg

Nommez le paquet et téléchargez-le. Ouvrez-le dans Anki ou choisissez **Fichier → Importer** dans Anki Desktop. Le paquet contient une carte basique par ligne de données. Le recto et le verso sont déjà associés, vous n’avez donc pas à choisir de séparateur dans Anki.

Chaque nouveau téléchargement crée un ensemble distinct de notes. Importer des paquets nouvellement générés avec le même contenu peut créer des doublons. Ce convertisseur traite uniquement du texte brut. Il n’intègre pas de médias, n’interprète pas le HTML et ne crée pas de cartes inversées. Limitez l’entrée à 256 Kio et 5000 cartes.

Pour choisir deux colonnes dans un tableau plus large, utilisez l’[éditeur CSV](../csv-editor/). Pour étudier immédiatement dans le navigateur, essayez le [créateur de cartes](../flashcard-maker/).
