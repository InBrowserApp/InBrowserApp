## Ouvrir un fichier Arrow ou Feather

Choisissez **Ouvrir un fichier de données** ou déposez un fichier `.arrow` ou `.feather` sur la visionneuse. Les fichiers et les flux Apache Arrow IPC sont pris en charge. Feather v2 utilise le même format de fichier Arrow IPC. La visionneuse lit les données non compressées ainsi que celles compressées avec LZ4 ou Zstandard. Si vous disposez d’un fichier Feather v1, enregistrez-le au format Feather v2 dans le programme qui l’a créé.

## Parcourir les lignes et lire le schéma

Dans **Données**, utilisez les commandes de pagination pour parcourir les enregistrements. Sélectionnez une cellule pour afficher sa valeur complète, y compris les textes longs, les listes et les enregistrements imbriqués. La table affiche les valeurs manquantes sous la forme `null`. Dans **Schéma**, vérifiez le type de données de chaque colonne, suivez les champs en retrait des types imbriqués et vérifiez si un champ peut contenir des valeurs nulles.

## Vérifier les nombres et les horodatages localement

La visionneuse conserve les chiffres des entiers 64 bits et des nombres décimaux. Les horodatages associés à un fuseau horaire sont affichés en UTC ; le fuseau horaire d’origine et la précision sont indiqués dans le schéma. Le fichier est décodé par un worker du navigateur sur votre appareil. La taille du fichier que vous pouvez ouvrir dépend de la mémoire disponible dans votre navigateur.
