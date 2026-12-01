## Générer un enregistrement TXT pour DMARC

Saisissez le domaine utilisé dans les adresses du champ From de vos e-mails. Choisissez une politique et ajoutez les boîtes qui doivent recevoir les rapports agrégés. Le générateur actualise l’enregistrement DNS à chaque modification. Copiez le nom et la valeur séparément dans un enregistrement TXT chez votre fournisseur DNS. Pour `example.com`, le nom complet est `_dmarc.example.com`. Si votre fournisseur ajoute le nom de la zone, omettez ce suffixe. Par exemple, le nom relatif de `_dmarc.news.example.com` dans la zone `example.com` est `_dmarc.news`. Si un enregistrement DMARC est déjà publié, mettez-le à jour.

## Choisir une politique DMARC

Commencez par `p=none` si vous voulez identifier les expéditeurs qui passent les contrôles DMARC. Ajouter une adresse de rapports agrégés renseigne la balise `rua`. Cet exemple demande l’envoi de rapports sans demander la mise en quarantaine ni le rejet des messages.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Consultez vos rapports et vérifiez que les expéditeurs légitimes passent les contrôles DMARC grâce à l’alignement SPF ou DKIM. `p=quarantine` demande aux serveurs de réception de traiter les messages en échec comme suspects. `p=reject` leur demande de refuser ces messages et convient généralement aux domaines dont les envois sont strictement contrôlés. N’adoptez cette politique qu’une fois les messages légitimes signés avec une signature DKIM dont le domaine est aligné. Chaque serveur de réception applique ses propres règles de distribution. Dans les paramètres avancés, vous pouvez définir une politique distincte pour les sous-domaines ou exiger une correspondance exacte du domaine pour l’alignement DKIM ou SPF.

## Publier et vérifier l’enregistrement

Enregistrez le TXT chez votre fournisseur DNS et recherchez le nom complet une fois la modification propagée. Si votre fournisseur impose une limite de 255 octets par chaîne, scindez les valeurs plus longues en plusieurs chaînes entre guillemets dans le même enregistrement TXT. Si une adresse de rapports agrégés se trouve sur le domaine d’une autre organisation, le domaine destinataire peut devoir autoriser la réception de ces rapports. Le générateur crée l’enregistrement dans votre navigateur. La publication, la vérification DNS et la réception des rapports passent par vos fournisseurs DNS et de messagerie. Consultez la [RFC 9989 sur la politique DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) et la [RFC 9990 sur les rapports agrégés](https://www.rfc-editor.org/rfc/rfc9990.html).
