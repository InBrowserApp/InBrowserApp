## Convertir un dossier PST Outlook en MBOX

Choisissez ou déposez un fichier de données Outlook (`.pst`), sélectionnez un dossier de courrier, comme la boîte de réception ou les éléments envoyés, puis cliquez sur **Exporter en MBOX**. Téléchargez le fichier `.mbox` quand il est prêt. Chaque fichier contient les messages du dossier sélectionné. Pour transférer un sous-dossier, sélectionnez-le et relancez l’export. Vous pouvez commencer par un petit dossier et l’ouvrir dans votre nouvelle application de messagerie avant de transférer le reste.

Pour créer un PST, ouvrez Outlook classique pour Windows et choisissez **Fichier → Ouvrir et exporter → Importer/Exporter → Exporter vers un fichier → Fichier de données Outlook (.pst)**. Sélectionnez le dossier à sauvegarder. Incluez les sous-dossiers si vous comptez les exporter un par un par la suite. Si vous disposez déjà d’une sauvegarde PST, ouvrez-la directement ici.

## Importer le MBOX dans Apple Mail ou Thunderbird

- **Apple Mail sur Mac**. Dans Mail, choisissez **Fichier → Importer des boîtes aux lettres**, sélectionnez **Fichiers au format mbox**, puis ouvrez le fichier téléchargé. Retrouvez les messages importés sous **Importation** dans la barre latérale, puis déplacez-les dans la boîte aux lettres de votre choix.
- **Thunderbird**. Installez le [module complémentaire ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). Sous **Dossiers locaux**, faites un clic droit sur le dossier de destination, ouvrez le menu du module et choisissez l’option d’importation d’un fichier MBOX.

Vous pouvez également ouvrir le fichier dans la [Visionneuse MBOX](../mbox-viewer/) pour vérifier les messages avant de les importer. Pour obtenir un fichier par e-mail, utilisez le [Convertisseur MBOX en EML](../mbox-to-eml-converter/).

## Ce que l’export des e-mails conserve

Le format MBOX regroupe plusieurs messages dans un seul fichier. Le convertisseur reconstitue chaque e-mail à partir du PST. Il inclut les dates enregistrées lorsqu’elles sont disponibles, le texte brut et le HTML lisibles, ainsi que les fichiers joints enregistrés avec le message. Les contacts, les événements du calendrier et les tâches restent dans le PST. Les catégories et les règles restent dans Outlook. Les dates et heures enregistrées sont exportées en UTC. Les éléments Outlook incorporés et les e-mails dont le corps est uniquement disponible en RTF peuvent être incomplets. Si le convertisseur signale du contenu manquant, comparez le dossier exporté à l’original avant de l’utiliser comme sauvegarde.

Le navigateur lit le PST et crée le MBOX sur votre appareil. Vous pouvez convertir une archive existante sans vous connecter à un compte ni installer Outlook. Pour une archive volumineuse, commencez par un petit dossier de courrier. Si vous avez un fichier de cache OST, exportez d’abord un PST depuis Outlook.
