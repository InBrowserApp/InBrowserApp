## Comment extraire les adresses e-mail d’un texte

Collez la ligne des destinataires d’un message, des notes de réunion ou des cellules d’un tableur. La liste se met à jour pendant la saisie. Les noms, chevrons et signes de ponctuation environnants sont omis. Copiez les adresses ou téléchargez un fichier texte brut contenant une adresse par ligne.

Par exemple, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` contient trois occurrences. Lorsque **Supprimer les doublons** est activé, la liste contient deux adresses dans leur ordre d’origine.

- `Ana@example.org`
- `sam+team@events.example.com`

## Quelles adresses sont considérées comme des doublons ?

Les noms de domaine ne tiennent pas compte des majuscules : la première forme de `Ana@example.org` est donc conservée. La partie avant le signe @ peut être sensible à la casse. L’extracteur conserve séparément `Ana@example.org`, `ana@example.org` et `Ana+work@example.org`. Il n’applique pas les règles propres aux fournisseurs concernant les points ou les étiquettes avec un signe plus. Désactivez la suppression des doublons pour conserver toutes les occurrences.

## Que reconnaît l’extracteur ?

Il recherche les adresses e-mail ASCII courantes avec un domaine contenant un point, y compris les sous-domaines et les étiquettes avec un signe plus. Les parties locales entre guillemets, les adresses non ASCII et les formes masquées comme `name [at] example.com` ne sont pas prises en charge. Vérifiez la liste avant de l’utiliser, surtout si la source contient du code ou des URL.

Le texte reste dans votre navigateur. L’outil n’ouvre aucun lien et ne contacte aucun serveur de messagerie. Trouver une adresse ne prouve pas que la boîte existe. Utilisez le [validateur d’adresse e-mail](/fr/tools/email-validator/) pour examiner la syntaxe d’une adresse.
