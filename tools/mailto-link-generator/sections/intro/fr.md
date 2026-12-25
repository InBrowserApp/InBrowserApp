## Comment créer un lien de messagerie ?

Saisissez une adresse comme `hello@example.com`. Ajoutez un objet ou un message en texte brut pour préparer un brouillon à l’expéditeur. Séparez les adresses par des virgules. Vous pouvez aussi laisser le destinataire vide pour créer un modèle réutilisable.

- Collez le **lien mailto** dans le champ URL d’un éditeur de site, d’un bouton ou d’une signature. Par exemple, `mailto:hello@example.com?subject=Suivi%20de%20commande` préremplit le destinataire et l’objet « Suivi de commande ».
- Collez le **code HTML** dans le code source de la page. Choisissez le texte visible du lien, par exemple « Poser une question sur une commande ». Ce texte ne figure pas dans l’e-mail.

## Espaces, caractères spéciaux et sauts de ligne

Dans une URL mailto, un espace devient `%20`, le signe plus devient `%2B` et un saut de ligne devient `%0D%0A`. Saisissez une seule fois le texte d’origine. Par exemple, `A & B` devient `A%20%26%20B`. La version HTML sépare les champs avec `&amp;` pour que le navigateur lise la bonne URL. Utilisez l’[encodeur et décodeur de composants d’URL](/fr/tools/url-component-encoder-decoder/) pour examiner une valeur encodée.

## Que se passe-t-il à l’ouverture du lien ?

Une application de messagerie configurée peut ouvrir un brouillon modifiable. L’expéditeur le relit et décide de l’envoyer ou non. Certaines applications ignorent les champs Cc ou Cci, tronquent les longs brouillons ou nécessitent une application de messagerie par défaut. Privilégiez un message court et testez le lien sur les appareils visés. Un lien mailto standard ne permet pas de joindre des fichiers.

Tous les champs sont visibles dans le lien, même les destinataires en Cci. Évitez les adresses privées et les informations confidentielles dans les liens publics. Cet outil accepte les adresses e-mail courantes en caractères ASCII sans nom d’affichage. Le [validateur d’e-mail](/fr/tools/email-validator/) vérifie la structure d’une adresse sans pouvoir confirmer l’existence de la boîte mail.
