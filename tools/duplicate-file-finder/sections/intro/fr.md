## Comment trouver les fichiers en double dans un dossier

Sélectionnez **Choisir un dossier** pour analyser un dossier et ses sous-dossiers. Essayez avec un dossier de téléchargements, des photos exportées ou une ancienne sauvegarde. Le rapport regroupe les fichiers au contenu identique et indique le chemin de chaque copie. Utilisez **Copier les chemins** pour enregistrer la liste de chaque groupe pendant que vous examinez les fichiers dans votre gestionnaire de fichiers. L’analyse s’exécute dans le navigateur et les fichiers restent sur votre appareil.

## Comment les doublons sont-ils détectés ?

Les fichiers de même taille sont des candidats. L’outil lit chaque candidat par blocs et compare sa somme SHA-256 à celle des autres candidats de même taille. Par exemple, `Downloads/photos/beach.jpg` et `Downloads/backup/beach-copy.jpg` figurent dans le même groupe si leurs octets sont identiques. Une photo redimensionnée, un document modifié ou un fichier portant seulement le même nom peut avoir un contenu différent.

## Que signifie la taille des copies supplémentaires ?

L’outil compte les fichiers que vous pourriez supprimer en conservant une copie par groupe. Un groupe de trois copies d’un fichier de 4 MiB comporte deux copies supplémentaires totalisant 8 MiB. Les groupes dont les copies supplémentaires occupent le plus d’espace apparaissent en premier. Choisissez le chemin à conserver selon l’endroit où vous utilisez le fichier. Les déplacements et suppressions se font dans votre gestionnaire de fichiers.
