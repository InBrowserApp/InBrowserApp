## Ouvrir un fichier HDF5

Choisissez **Ouvrir un fichier HDF5** ou déposez un fichier `.h5` ou `.hdf5` sur la visionneuse. HDF5 stocke des données scientifiques et techniques dans une hiérarchie de groupes et de jeux de données. Développez un groupe dans **Contenu du fichier** pour trouver ses jeux de données, ou sélectionnez le groupe racine pour examiner les attributs du fichier.

## Lire les attributs et les tranches de tableaux

Sélectionnez un jeu de données pour voir son type de données et sa forme. Utilisez **Attributs** pour examiner les métadonnées, comme les unités, les étiquettes et les descriptions, ainsi que les valeurs stockées. L’onglet **Données** affiche une petite partie du tableau. Pour les tableaux à trois dimensions ou plus, saisissez l’indice de chaque axe précédent, puis utilisez **Première ligne** et **Première colonne** pour choisir une plage dans les deux dernières dimensions. Sélectionnez **Lire la tranche** pour mettre à jour le tableau. Les indices commencent à zéro.

## Parcourir votre fichier localement

La visionneuse s’exécute dans un worker du navigateur et lit les parties sélectionnées du fichier sur votre appareil. Elle peut lire les données HDF5 numériques, textuelles et composites courantes, y compris les jeux de données compressés avec gzip. Les liens vers d’autres fichiers affichent leur cible. Les jeux de données qui nécessitent un filtre supplémentaire ou des données dans un autre fichier peuvent n’afficher que leurs métadonnées.
