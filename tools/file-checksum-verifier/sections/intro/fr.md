## Comment vérifier la somme de contrôle d’un fichier

Choisissez le programme d’installation, l’image ISO, l’archive ou la sauvegarde à vérifier. Copiez sa somme depuis la page de publication ou le fichier de sommes, collez-la dans **Somme de contrôle publiée**, puis sélectionnez **Vérifier la somme**. L’outil détecte l’algorithme et compare la somme aux octets du fichier. Il lit le fichier sur votre appareil sans le téléverser.

## Quels formats puis-je coller ?

Le vérificateur accepte les valeurs hexadécimales MD5, SHA-1, SHA-256, SHA-384 et SHA-512 en majuscules ou en minuscules. Vous pouvez aussi coller une ligne comme `SHA256 (release.zip) = …` ou l’empreinte et le nom de fichier de `sha256sum`. Pour une liste comme `SHA256SUMS`, l’outil recherche l’entrée correspondant au fichier choisi. Si vous avez renommé le téléchargement, collez sa ligne d’origine seule.

## Vérifier un dossier avec SHA256SUMS

Sélectionnez **Plusieurs fichiers** et choisissez le dossier contenant vos téléchargements. Ouvrez le fichier de sommes UTF-8 de l’éditeur ou collez la liste, puis sélectionnez **Vérifier les fichiers**. Vous pouvez aussi sélectionner des fichiers individuels si la liste ne contient que des noms de fichiers. Le traitement reste dans votre navigateur.

Par exemple, si la liste contient `images/disk.iso` et `docs/guide.pdf`, choisissez le dossier qui contient à la fois `images` et `docs`. Les chemins distinguent les majuscules des minuscules et utilisent des barres obliques. Le préfixe `./` est facultatif. Les fichiers de même nom dans différents dossiers sont vérifiés séparément. Les lignes vides et les commentaires commençant par `#` sont ignorés.

Le rapport affiche un résultat par chemin et par algorithme. Une entrée manquante signifie qu’aucun fichier sélectionné ne correspond au chemin. Un fichier illisible n’a pas pu être vérifié. Les fichiers hors liste sont comptés et ignorés, y compris le fichier de sommes lui-même si vous l’avez sélectionné. Utilisez **Afficher uniquement les problèmes** pour examiner les différences ou **Télécharger le rapport CSV** pour obtenir toutes les sommes de la liste et les valeurs calculées.

## Que signifie une correspondance des sommes ?

Elle confirme que le fichier produit la même empreinte que la référence saisie. Pour vérifier un téléchargement, obtenez la référence auprès de l’éditeur et privilégiez SHA-256 ou plus robuste si disponible. MD5 et SHA-1 permettent de comparer des fichiers anciens à des valeurs existantes. Si l’éditeur signe ses sommes, vérifiez cette signature pour établir l’origine de la référence. Le [guide de vérification d’Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) explique comment les deux vérifications se complètent.

## Pourquoi les sommes ne correspondent-elles pas ?

Vérifiez que la référence concerne la même version, le même système et la même architecture. Comparez le fichier tel que téléchargé, avant extraction ou modification. Si la référence est correcte, téléchargez à nouveau le fichier auprès de l’éditeur et recommencez. Si la différence persiste, les octets téléchargés restent différents de la référence.
