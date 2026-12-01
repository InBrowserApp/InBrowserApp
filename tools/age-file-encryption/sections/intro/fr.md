## Chiffrer un fichier au format age

Ouvrez **Chiffrer** et choisissez un fichier. Sélectionnez **Phrase de passe** pour le protéger avec une phrase mémorisable, ou utilisez **Clés publiques des destinataires** pour le chiffrer pour une personne possédant une clé age. Saisissez un destinataire par ligne ou choisissez un fichier de destinataires. Chaque destinataire indiqué peut déchiffrer le fichier `.age` obtenu avec sa propre clé privée. Après le chiffrement, choisissez **Télécharger le fichier**.

## Déchiffrer un fichier age dans le navigateur

Ouvrez **Déchiffrer** et choisissez un fichier age binaire ou ASCII armé. Saisissez la phrase de passe d’origine, ou sélectionnez **Clé privée** puis saisissez la clé ou choisissez son fichier d’identité. Le navigateur vérifie le fichier chiffré avant de rendre le résultat disponible. Comme age stocke le contenu du fichier, un nom déchiffré est proposé à partir du nom sélectionné.

## Utiliser les mêmes fichiers avec la ligne de commande age

L’outil prend en charge les clés publiques natives `age1` et hybrides `age1pq1` ainsi que leurs clés privées correspondantes. Par exemple, `age -p -o report.pdf.age report.pdf` crée un fichier chiffré par phrase de passe, et `age -d -i key.txt -o report.pdf report.pdf.age` ouvre un fichier chiffré pour des destinataires. Les fichiers dont le facteur de travail de phrase de passe dépasse 18 nécessitent la ligne de commande age. Le navigateur traite le fichier et les secrets localement.
