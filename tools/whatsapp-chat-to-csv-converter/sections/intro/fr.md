## Exporter une discussion WhatsApp vers Excel ou Google Sheets

Sur Android, ouvrez la discussion individuelle ou de groupe, ouvrez le menu à trois points, puis choisissez **Plus → Exporter la discussion**. Sur iPhone, touchez le nom du contact ou du groupe en haut de la discussion, puis choisissez **Exporter la discussion**. Sélectionnez **Sans médias** si vous souhaitez conserver uniquement les messages, puis enregistrez le fichier à un endroit où vous le retrouverez facilement. Consultez le [Centre d’aide WhatsApp](https://faq.whatsapp.com/1180414079177245/) pour suivre les étapes de l’export.

Vérifiez l’aperçu et téléchargez le CSV. Dans Excel, choisissez **Données → À partir d’un fichier texte/CSV**, puis UTF-8 et la virgule comme séparateur. Dans Google Sheets, importez le CSV comme fichier. Importez les colonnes de l’expéditeur et du message en tant que texte pour conserver les numéros et les zéros initiaux.

## Contenu de chaque ligne

Le CSV utilise quatre en-têtes fixes. Un message d’Alex à 09:30 le 14 mai 2026 donne les valeurs suivantes.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Le CSV conserve l’heure locale du fichier exporté. Le choix du format de date ne s’affiche que si les dates du fichier ne permettent pas de déterminer l’ordre du jour et du mois. Par exemple, `04/05/2026` peut désigner le 4 mai ou le 5 avril. Dans ce cas, choisissez le format du téléphone avant de télécharger le CSV. Comparez les premières lignes à la discussion d’origine.

Les sauts de ligne d’un message restent dans une cellule. Pour une notification système sans expéditeur, cette cellule est vide. Une apostrophe est ajoutée au début du texte susceptible de déclencher une formule. Utilisez l’[éditeur CSV](../csv-editor/) pour vérifier les lignes ou [masquer des colonnes](../csv-column-redactor/) avant le partage.

## Quels fichiers puis-je convertir ?

Traitez une discussion exportée à la fois. Un ZIP peut contenir des médias, mais le convertisseur ne lit que le texte de la discussion. Les références aux pièces jointes restent du texte. Il ne peut ni ouvrir des sauvegardes chiffrées ni récupérer des messages supprimés. Les formats d’horodatage inhabituels et les en-têtes de messages collés peuvent modifier le regroupement des lignes.

La conversion s’effectue dans votre navigateur. Le fichier téléchargé peut contenir des messages privés et des numéros de téléphone. Pour rechercher dans la discussion ou imprimer un extrait, ouvrez la [visionneuse de discussion WhatsApp](../whatsapp-chat-viewer/).
