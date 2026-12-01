## Comment fractionner un fichier

Choisissez un fichier sous **Fractionner le fichier** et définissez la taille maximale des parties. Un fichier de 250 MiB fractionné à 100 MiB produit deux parties de 100 MiB et une de 50 MiB. Téléchargez les parties séparément ou utilisez **Télécharger les parties en ZIP** pour les enregistrer ensemble. Extrayez le ZIP pour obtenir les parties distinctes à transférer.

## Comment réunir des parties numérotées

Ouvrez **Réunir les parties** et sélectionnez toutes les parties d’un fichier. L’outil lit les numéros dans les noms et classe les parties par ordre numérique. Il accepte des noms comme `backup.bin.part001-of-003` et des suffixes numériques simples comme `backup.bin.001`. Lorsque le jeu est prêt, sélectionnez **Télécharger le fichier réuni** pour retrouver `backup.bin`.

## Vérifier que toutes les parties sont présentes

Conservez chaque nom généré avec son numéro et son total. Dans un jeu de trois, `backup.bin.part001-of-003` et `backup.bin.part002-of-003` indiquent à l’outil que la partie 3 manque. Les noms à suffixe simple comme `.001` indiquent leur ordre. Pour réunir ce format, sélectionnez le jeu complet, y compris la dernière partie. Le fractionnement et la réunion opèrent sur les octets bruts dans votre appareil.
