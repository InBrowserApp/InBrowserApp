## Comment convertir un fichier OFX ou QFX en Excel

Téléchargez un relevé OFX ou Quicken QFX auprès de votre banque ou de l’émetteur de votre carte, puis ouvrez-le ici. L’aperçu vous permet de vérifier les dates, les libellés, le signe des montants et les devises. Choisissez **Télécharger le fichier Excel** pour obtenir un classeur .xlsx avec filtres, ou **Télécharger le CSV** pour obtenir un fichier texte UTF-8 à importer dans votre logiciel de comptabilité.

Le convertisseur accepte les versions 1.x et 2.x d’OFX, y compris les fichiers QFX qui utilisent le même format de relevé. Il lit les opérations de compte et de carte déjà comptabilisées et conserve leur ordre. Si un fichier contient des relevés de plusieurs comptes, les colonnes de compte, de banque et d’agence permettent de distinguer les opérations.

## Contenu du fichier exporté

Chaque opération occupe une ligne. L’export inclut, selon les données disponibles, la date de comptabilisation, le libellé, le montant, la devise, les identifiants de compte, de banque et d’agence, le type de compte, le type d’opération, la note et l’identifiant de l’opération. Les montants sont exportés avec leur signe et dans la devise indiquée pour chacun. Le solde indiqué sur le relevé ne figure pas dans le tableau des opérations, qui ne calcule pas de solde cumulé.

Dans le classeur Excel, vous pouvez filtrer depuis la ligne d’en-tête, trier par date et additionner les montants. Si vous importez le CSV dans Excel, utilisez le type texte pour les identifiants de compte et d’opération afin de conserver les zéros initiaux. Avant le rapprochement bancaire, vérifiez sur le relevé d’origine les lignes dont la date ou le montant est manquant.

## Vos relevés restent dans votre navigateur

Le convertisseur lit votre fichier dans votre navigateur sans se connecter à votre banque ni envoyer le relevé. Vous pouvez tester la conversion avec le relevé d’exemple. Pour effectuer la conversion inverse, utilisez le convertisseur CSV en OFX ou Excel en OFX.
