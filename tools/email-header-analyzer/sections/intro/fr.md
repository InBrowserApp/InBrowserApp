## Copier les en-têtes d’origine de l’e-mail

Ouvrez la source du message et copiez tous les en-têtes, ou ouvrez un fichier EML enregistré. Dans Gmail, choisissez **Afficher l’original** dans le menu Plus du message. Dans Outlook, les en-têtes Internet figurent dans les détails du message. L’analyseur traite la section des en-têtes localement dans votre navigateur. Consultez les instructions de [Gmail](https://support.google.com/mail/answer/29436?hl=en) et d’[Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Lire le parcours SMTP du message

Lorsqu’ils acceptent un message, les serveurs de messagerie ajoutent un en-tête `Received` au début de la section. La chronologie inverse l’ordre de ces champs pour afficher d’abord le saut le plus ancien. Chaque saut indique le serveur d’envoi, le serveur de réception, le protocole s’il est indiqué et l’horodatage en UTC. Ouvrez **En-tête Received** pour comparer les données extraites avec le champ d’origine. Consultez la [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) et la [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Interpréter les délais entre les sauts

Le délai correspond à l’écart entre deux horodatages consécutifs. Dans l’exemple, le relais d’envoi et le relais de réception enregistrent le message à 42 secondes d’intervalle. Un horodatage manquant laisse un délai indéterminé. Si un horodatage est antérieur à celui du saut précédent, vérifiez si les horloges des serveurs sont décalées. Les en-têtes décrivent le parcours enregistré dans cette copie du message. Consultez les journaux de votre fournisseur de messagerie pour confirmer où un retard s’est produit ou si le message est arrivé dans une boîte de réception.
