## Comment vérifier les liens Markdown d’un dossier

Choisissez le dépôt ou le dossier de documentation qui contient les fichiers Markdown et les ressources liées. L’outil vérifie les liens et les images Markdown, y compris les liens par référence et les liens vers les titres du même fichier. Pour chaque problème, ouvrez le fichier source indiqué pour retrouver et corriger le lien. L’outil lit les fichiers sélectionnés dans votre navigateur.

## Comment fonctionnent les chemins relatifs et les liens vers les titres

Un lien comme `../images/logo.png` est résolu à partir du fichier Markdown qui le contient. Un chemin qui commence par / est résolu à partir du dossier sélectionné, selon les règles des liens de dépôt sur GitHub. Pour les cibles Markdown, l’outil vérifie les ancres de titre au format GitHub, y compris les suffixes des titres répétés. Les URL externes sont ignorées. Pour les liens vers des fichiers d’un autre type, l’outil vérifie que le fichier existe.

## Comment réparer les liens Markdown rompus

Vérifiez l’orthographe et la casse des noms de fichiers et de dossiers. Utilisez `%20` pour représenter un espace dans la destination d’un lien. Si un titre est introuvable, vérifiez que le fragment après `#` correspond au titre du fichier Markdown cible. Si un lien mène en dehors du dossier sélectionné, choisissez le dossier racine du projet qui contient la destination, puis relancez la vérification.
