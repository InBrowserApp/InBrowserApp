## Comment vérifier la somme de contrôle d’un fichier

Choisissez le programme d’installation, l’image ISO, l’archive ou la sauvegarde à vérifier. Copiez sa somme depuis la page de publication ou le fichier de sommes, collez-la dans **Somme de contrôle publiée**, puis sélectionnez **Vérifier la somme**. L’outil détecte l’algorithme et compare la somme aux octets du fichier. Il lit le fichier sur votre appareil sans le téléverser.

## Quels formats puis-je coller ?

Le vérificateur accepte les valeurs hexadécimales MD5, SHA-1, SHA-256, SHA-384 et SHA-512 en majuscules ou en minuscules. Vous pouvez aussi coller une ligne comme `SHA256 (release.zip) = …` ou l’empreinte et le nom de fichier de `sha256sum`. Pour une liste comme `SHA256SUMS`, l’outil recherche l’entrée correspondant au fichier choisi. Si vous avez renommé le téléchargement, collez sa ligne d’origine seule.

## Que signifie une correspondance des sommes ?

Elle confirme que le fichier produit la même empreinte que la référence saisie. Pour vérifier un téléchargement, obtenez la référence auprès de l’éditeur et privilégiez SHA-256 ou plus robuste si disponible. MD5 et SHA-1 permettent de comparer des fichiers anciens à des valeurs existantes. Si l’éditeur signe ses sommes, vérifiez cette signature pour établir l’origine de la référence. Le [guide de vérification d’Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) explique comment les deux vérifications se complètent.

## Pourquoi les sommes ne correspondent-elles pas ?

Vérifiez que la référence concerne la même version, le même système et la même architecture. Comparez le fichier tel que téléchargé, avant extraction ou modification. Si la référence est correcte, téléchargez à nouveau le fichier auprès de l’éditeur et recommencez. Si la différence persiste, les octets téléchargés restent différents de la référence.
