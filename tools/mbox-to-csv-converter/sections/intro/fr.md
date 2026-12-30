## Exporter une boîte aux lettres vers un tableur

Choisissez un fichier MBOX pour créer un index de votre courrier dans lequel effectuer des recherches. L’aperçu affiche jusqu’à dix messages. Téléchargez le CSV pour filtrer toute la boîte aux lettres par expéditeur ou trouver toutes les réponses ayant un objet donné. Chaque message occupe une ligne dans l’ordre du fichier, même lorsque plusieurs appartiennent à la même conversation.

- **Gmail :** Extrayez l’archive Google Takeout et choisissez un fichier `.mbox` dans le dossier Mail.
- **Thunderbird :** Pour un dossier MBOX, sélectionnez le fichier nommé, par exemple, `Inbox`. Le fichier `Inbox.msf` correspondant est seulement un index.
- **Apple Mail :** Ouvrez le dossier `.mbox` exporté et choisissez le fichier nommé `mbox`.

## Contenu du CSV

Les cinq noms de colonnes restent identiques dans toutes les langues. `Date` conserve le texte de l’en-tête et son fuseau horaire. `From` et `To` contiennent les noms et adresses. `Subject` contient l’objet décodé et `Message-ID` peut aider à identifier les copies d’un même e-mail. Les valeurs manquantes restent vides. Par exemple, les deux destinataires d’un message figurent dans une seule cellule.

Importez le fichier en UTF-8 avec une virgule comme séparateur. Choisissez des colonnes de texte pour conserver les dates telles qu’elles sont écrites. Une apostrophe protège le texte qui pourrait être interprété comme une formule de tableur. Le CSV peut révéler des adresses et objets privés.

Comparez le nombre obtenu avec celui des messages individuels dans votre messagerie. Un séparateur endommagé peut masquer un message. La lecture des en-têtes est limitée à 64 Kio par message.

Les corps des messages et les pièces jointes sont exclus. Pour lire l’e-mail complet, utilisez la [visionneuse MBOX](../mbox-viewer/). Pour des fichiers EML, EMLX ou MSG séparés, utilisez le [convertisseur d’e-mails en CSV](../email-to-csv-converter/).
