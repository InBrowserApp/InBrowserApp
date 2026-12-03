## Récupérer les fichiers d’une archive ZIP endommagée

1. Sélectionnez **Choisir un fichier ZIP** ou déposez l’archive sur l’outil. Le navigateur analyse l’archive sur votre appareil.
2. Consultez la section **Fichiers récupérés**. Les fichiers de cette liste ont été lus jusqu’au bout et ont passé les contrôles du décodeur ZIP. Les fichiers illisibles que l’outil a pu identifier sont affichés séparément.
3. Téléchargez les fichiers un par un ou sélectionnez **Télécharger les fichiers récupérés en ZIP** pour les regrouper dans une nouvelle archive en conservant leurs dossiers.

## Quels fichiers peut-on encore récupérer ?

Une archive ZIP contient à la fin un répertoire central qui en répertorie le contenu. Si le téléchargement s’interrompt avant ce répertoire, certains fichiers peuvent avoir un en-tête lisible et des données complètes dans la partie déjà téléchargée. Par exemple, si une archive contient trois fichiers et que le téléchargement s’arrête au milieu du troisième, il est souvent possible de récupérer les deux premiers.

Les fichiers dont les données compressées sont incomplètes ou dont la somme de contrôle est incorrecte sont écartés du nouveau ZIP. Lorsque le décodeur peut poursuivre sa lecture au-delà d’un fichier endommagé, il peut également récupérer les fichiers intacts qui suivent. Si un fichier attendu est absent des résultats, essayez une autre copie du ZIP ou terminez le téléchargement d’origine.
