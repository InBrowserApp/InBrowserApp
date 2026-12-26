## Comment vérifier un numéro de téléphone

Saisissez un numéro précédé du signe plus et de l’indicatif du pays. Pour un numéro national, sélectionnez le pays ou la région où il a été attribué. Un `+` initial est prioritaire sur cette sélection. Pour trouver plusieurs numéros dans un e-mail ou un document, utilisez l’[extracteur de numéros de téléphone](../phone-number-extractor/).

Par exemple, sélectionnez le Royaume-Uni et saisissez `020 7946 0958`. Le zéro initial est ici un préfixe national de numérotation. Le même numéro s’écrit `+44 20 7946 0958` au format international. Conservez les chiffres d’origine lorsque vous saisissez un numéro national. Dans certains pays, dont l’Italie, un zéro initial peut faire partie du numéro international.

## Quel format copier ?

- **E.164** utilise un signe plus et jusqu’à 15 chiffres, indicatif du pays compris. Pour cet exemple, enregistrez `+442079460958` dans une base de contacts. Utilisez un champ texte pour conserver le signe plus.
- **International** et **National** utilisent des espaces et une ponctuation habituels pour l’affichage. Le format national suppose que le lecteur connaît la région.
- **Lien téléphonique** fournit un URI pour un site web ou une [vCard](../vcard-generator/). Saisissez `+1 202 555 0148 ext. 23` pour obtenir `tel:+12025550148;ext=23`. Le poste apparaît séparément du numéro principal et ne figure pas dans le format E.164.

## Que signifie un résultat valide ?

Une longueur possible ne suffit pas. L’outil utilise les règles de numérotation de libphonenumber-js pour vérifier aussi les chiffres. Une plage récemment introduite peut manquer jusqu’à la mise à jour de ces règles. Les numéros courts de service et les numéros d’urgence ne sont pas concernés par cette vérification.

Le numéro reste dans votre navigateur. Aucun appel ni message n’est envoyé. Une correspondance ne prouve ni qu’une personne possède le numéro ni qu’il peut recevoir des appels ou des SMS.
