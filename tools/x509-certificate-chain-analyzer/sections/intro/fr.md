## Vérifier une chaîne de certificats PEM

Ouvrez un fichier PEM contenant les certificats, comme `fullchain.pem`, ou collez les blocs de certificats. Placez le certificat final en premier, puis les certificats des autorités intermédiaires dans l’ordre de la chaîne d’émission. Si vous disposez du certificat racine, vous pouvez l’ajouter en dernier. Sélectionnez **Vérifier la chaîne** pour afficher l’émetteur, les dates de validité en UTC et le résultat de la vérification de signature de chaque certificat.

## Repérer un émetteur absent ou incorrect

Chaque certificat est vérifié avec le certificat suivant. Si le nom de l’émetteur diffère, contrôlez l’ordre des certificats et cherchez un éventuel intermédiaire manquant. Si les noms correspondent et que la signature échoue à la vérification, l’émetteur peut avoir le même nom et une clé différente. L’analyseur vérifie aussi les contraintes de base CA de l’émetteur, l’usage de la clé pour la signature de certificats lorsqu’il est indiqué et la limite de longueur du chemin de certification.

Les serveurs TLS envoient généralement le certificat final et les intermédiaires. Si l’émetteur du dernier certificat est absent de l’ensemble, vérifiez s’il s’agit d’un intermédiaire que votre serveur doit envoyer ou d’une racine à laquelle vos clients font déjà confiance. Une autosignature valide se vérifie avec la clé publique du certificat lui-même. La confiance dans ce certificat dépend des ancres de confiance configurées sur le client.

## Interpréter la validité et la confiance

La période de validité est comparée à l’heure actuelle de votre appareil. Ces vérifications aident à diagnostiquer le contenu de l’ensemble PEM. Le magasin de confiance du client, le nom d’hôte, l’usage du certificat, les informations de révocation et les règles supplémentaires de validation de chemin déterminent si une application accepte la chaîne. Les certificats restent dans votre navigateur. Consultez la [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) pour les profils de certificats et [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) pour vérifier une chaîne avec un magasin de confiance explicite.
