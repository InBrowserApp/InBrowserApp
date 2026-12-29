## Quels messages Discord puis-je exporter ?

Votre [pack de données Discord](https://support.discord.com/hc/fr/articles/360004957991) contient les messages que **vous avez envoyés** en privé, dans les discussions de groupe et dans les salons des serveurs. Demandez-les dans Paramètres utilisateur → Données et confidentialité. Les réponses des autres et les messages que vous avez supprimés sont absents. La conversation ne peut donc pas être reconstituée.

## Regrouper les salons ou en exporter un seul

Ouvrez le ZIP pour regrouper les dossiers des salons. Seuls les fichiers JSON de messages sont lus. Pour un seul salon, extrayez son fichier `messages.json` et ouvrez-le séparément. Les anciens packs contenant `messages.csv` fournissent déjà des fichiers CSV que cet outil ne traite pas.

Limites : 512 MiB par ZIP ou au total, 32 MiB par fichier de messages et 500 000 messages.

Chaque ligne conserve l’horodatage d’origine, l’identifiant du message, le texte et les liens vers les pièces jointes. Pour un message de `Messages/c123456789012345678/messages.json`, la colonne `channel_id` contient `123456789012345678`. Avec un JSON seul, le nom du dossier manque et la colonne reste vide. Les liens peuvent expirer. Le CSV les conserve sans télécharger les pièces jointes.

## Préserver les identifiants longs dans Excel

Choisissez **Données → À partir d’un fichier texte/CSV** et définissez les deux colonnes d’identifiants au format **Texte** avant le chargement. Ouvrir directement le CSV risque d’arrondir les identifiants de plus de 15 chiffres. Le fichier UTF-8 utilise des virgules comme séparateurs et des guillemets pour conserver les sauts de ligne. Une apostrophe initiale protège les cellules susceptibles d’être interprétées comme des formules.

Filtrez par salon dans l’[éditeur CSV](../csv-editor/). Avant de partager un extrait, vérifiez que le texte ne révèle rien de privé et [supprimez les colonnes sensibles](../csv-column-redactor/) comme celle des liens vers les pièces jointes.
