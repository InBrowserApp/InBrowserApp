## Masquer des colonnes dans un fichier CSV

Ouvrez un fichier UTF-8 ou collez des cellules d’un tableur. La première ligne doit contenir des noms de colonnes uniques. Vérifiez que le séparateur produit les colonnes attendues avant de choisir celles à masquer. Le traitement reste dans cet onglet du navigateur.

- **Conserver** garde la colonne et ses valeurs.
- **Supprimer** retire toute la colonne, y compris son en-tête.
- **Masquer** remplace chaque valeur non vide par `***`. Les champs vides restent vides.
- **Remplacer par des identifiants** attribue un identifiant séquentiel à chaque valeur distincte non vide dans sa colonne. La comparaison est exacte et tient compte des majuscules et des espaces.

## Partager un échantillon sans noms de clients

Supposons que la première colonne contienne `Mina`, `Leo` et `Mina` pour trois commandes. Remplacez cette colonne par des identifiants pour obtenir `ID-1-1`, `ID-1-2` et `ID-1-1`. Supprimez la colonne des adresses e-mail et conservez les numéros de commande. Le destinataire peut regrouper la première et la troisième commande sans voir le nom du client.

Les identifiants sont attribués séparément pour chaque colonne dans l’ordre de première apparition. Ils peuvent changer si vous réordonnez les lignes. Ne les utilisez pas pour rapprocher des clients entre différents exports.

## Vérifier le résultat avant de le partager

Le remplacement des identifiants est une pseudonymisation. Des dates ou lieux inhabituels, du texte libre ou des motifs répétés peuvent encore révéler des identités. Cet outil ne détecte pas automatiquement les données personnelles. Vérifiez les en-têtes, toutes les colonnes conservées et le fichier exporté entier. Utilisez l’[outil de masquage de texte](../text-redactor/) pour les phrases sensibles dans les notes.

Copiez le résultat sous forme de texte séparé par des tabulations pour un tableur ou téléchargez un fichier CSV UTF-8. Une apostrophe précède les formules potentielles à l’export. Les lignes source entièrement vides sont ignorées. Pour corriger des cellules individuelles, utilisez l’[éditeur CSV](../csv-editor/).
