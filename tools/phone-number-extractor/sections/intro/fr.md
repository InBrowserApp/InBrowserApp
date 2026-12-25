## Extraire des numéros de téléphone d’un texte

Collez des coordonnées, notes de réunion ou signatures d’e-mail dans **Texte source**. Par défaut, l’extracteur cherche les numéros internationaux commençant par `+`. Pour inclure les numéros nationaux, choisissez leur pays ou région. Les numéros internationaux avec indicatif fonctionnent toujours lorsqu’une région est sélectionnée.

Par exemple, choisissez le Royaume-Uni pour reconnaître `020 7946 0958`. Il devient `+442079460958`, comme `+44 20 7946 0958`. Si votre liste contient des numéros nationaux de plusieurs pays, traitez chaque groupe séparément ou ajoutez d’abord les bons indicatifs internationaux.

## Quels numéros sont conservés ?

Les résultats suivent l’ordre du texte source. Espaces, parenthèses et traits d’union sont supprimés. Avec **Supprimer les doublons**, seule la première occurrence de chaque numéro normalisé est listée. Les extensions reconnues restent distinctes. Par exemple, `+1 202-555-0148 ext. 23` devient `+12025550148 ext. 23`.

Utilisez un numéro par ligne ou séparez les entrées par des virgules, points-virgules ou tabulations. Indiquez explicitement les extensions avec `ext.` ou `x`. Les numéros courts et formats inhabituels peuvent être manqués. Certains identifiants ressemblent à des numéros de téléphone. Une correspondance ne confirme pas qu’une ligne est active et n’identifie pas son propriétaire.

## Copier ou enregistrer la liste

Vérifiez les résultats avant de les copier ou de télécharger la liste en texte UTF-8. Avant de coller dans un tableur, formatez la colonne cible comme texte pour conserver le `+` initial. Le traitement reste dans votre navigateur. Collez au maximum 50 000 caractères à la fois.

Pour les adresses e-mail du même texte, utilisez l’[extracteur d’e-mails](../email-extractor/). Pour masquer des données personnelles avant de partager un document, utilisez l’[outil de masquage de texte sensible](../text-redactor/).
