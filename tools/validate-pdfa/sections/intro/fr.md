## Comment valider un fichier PDF/A

Choisissez ou déposez un PDF pour lancer le contrôle de conformité. Le mode **Automatique** utilise le profil PDF/A déclaré dans le fichier et applique **PDF/A-2b** lorsqu’il n’en détecte aucun. Si votre service d’archives, votre système de classement ou votre portail de dépôt impose un profil, sélectionnez-le dans **Profil de validation**. L’outil vérifie localement votre document d’origine avec veraPDF.

## Que vérifie le contrôle de conformité PDF/A ?

PDF/A désigne la famille de normes ISO 19005 pour la conservation à long terme des documents PDF. Les règles varient selon le profil et couvrent notamment l’incorporation des polices, la gestion des couleurs, les métadonnées, le chiffrement et les pièces jointes autorisées. Le résultat indique la déclaration détectée dans le PDF et le profil utilisé pour la validation. Le contrôle confronte la conformité déclarée dans le fichier aux règles du profil.

## Lire les résultats et télécharger un rapport

Un résultat conforme signifie que le fichier a réussi les contrôles que veraPDF a pu réaliser pour le profil sélectionné. En cas d’échec, commencez par consulter les clauses ISO indiquées. Développez une règle pour voir des exemples de contrôles en échec et les emplacements où veraPDF a repéré les problèmes. La même règle peut être enfreinte en plusieurs endroits, par exemple sur plusieurs pages ou avec plusieurs polices. Ouvrez les messages de l’analyseur pour consulter les problèmes rencontrés lors de la lecture. Téléchargez le rapport JSON pour conserver le profil, les décomptes et les informations de diagnostic disponibles.

## Quels profils PDF/A peut-on vérifier ?

Vous pouvez vérifier **PDF/A-1a et 1b**, **PDF/A-2a, 2b et 2u**, **PDF/A-3a, 3b et 3u** ainsi que **PDF/A-4, 4e et 4f**. Utilisez le profil exact accepté par le destinataire. Si vous créez une copie d’archivage avec le convertisseur PDF/A associé, validez-la avant de l’envoyer.
