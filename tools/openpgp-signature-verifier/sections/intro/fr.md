## Comment vérifier la signature PGP ou GPG d’un fichier

Choisissez le fichier téléchargé, puis sa **Signature détachée**. Les noms de signature se terminent souvent par `.asc`, `.sig` ou `.gpg`. Dans **Clé publique**, sélectionnez le fichier de clé publique de l’éditeur ou collez son texte au format ASCII armé. Sélectionnez **Vérifier la signature**. Le navigateur traite les trois entrées localement.

## Trouver la signature correspondant au fichier

Une signature détachée est un fichier OpenPGP distinct, par exemple `release.tar.gz.asc` à côté de `release.tar.gz`. Sélectionnez la même version et la même plateforme pour les deux fichiers. La commande GnuPG correspondante est `gpg --verify release.tar.gz.asc release.tar.gz`. Les signatures en mode texte normalisent les fins de ligne pendant la vérification. Utilisez le téléchargement original tel que fourni.

## Vérifier le signataire et l’empreinte de la clé publique

Une signature valide correspond au fichier et à une clé publique fournie. Comparez l’empreinte de la clé publique à celle publiée sur une source fiable. Si aucune clé publique ne correspond, procurez-vous la clé utilisée pour signer cette version. Si la vérification échoue avec la clé attendue, vérifiez que le téléchargement et la signature détachée correspondent.
