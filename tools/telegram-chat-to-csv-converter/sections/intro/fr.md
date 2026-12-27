## Comment exporter une discussion Telegram en CSV ?

Dans Telegram Desktop, ouvrez la discussion, cliquez sur les trois points et choisissez **Exporter l’historique de la discussion**. Sélectionnez le format JSON. Si vous ne souhaitez garder que les messages, décochez les médias. Ouvrez ici le fichier `result.json` obtenu.

Si l’export du compte contient plusieurs discussions dans `chats.list`, sélectionnez-en une. Seule cette discussion apparaît dans l’aperçu et le fichier téléchargé. Ouvrez le CSV encodé en UTF-8 dans l’[éditeur CSV](/fr/tools/csv-editor/) ou [convertissez-le en fichier Excel](/fr/tools/csv-to-xlsx-converter/).

## Que contient chaque ligne ?

Telegram peut découper un message en fragments selon sa mise en forme. Par exemple, `["Meet at ", {"type":"bold","text":"10"}]` donne `Meet at 10` dans une seule cellule. Le CSV conserve les sauts de ligne et le texte visible des liens. La mise en forme disparaît et les fichiers liés ne sont pas téléchargés.

Chaque ligne indique les identifiants de la discussion et du message, la date d’origine, l’auteur, le texte et, le cas échéant, l’identifiant du message auquel l’auteur répond et les chemins des médias. Les événements de service indiquent qui a effectué quelle action. Une photo sans légende peut laisser la cellule de texte vide. Les dates sont reprises sans conversion de fuseau horaire.

## Pourquoi certaines entrées sont-elles ignorées ?

Les entrées sans identifiant de message, sans date ou sans type reconnu sont ignorées. Le carnet de contacts du compte est exclu. Les noms, les identifiants et les chemins de fichiers peuvent toutefois révéler une identité. [Masquez les colonnes sensibles](/fr/tools/csv-column-redactor/) avant tout partage. Une apostrophe précède les valeurs que le tableur pourrait interpréter comme des formules.
