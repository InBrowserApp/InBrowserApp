## Comment remplir un modèle Word à partir d’un CSV

Dans un document Word, tapez le nom du champ entre doubles accolades, par exemple `{{Name}}`, là où la valeur doit apparaître. Dans le CSV, nommez la colonne `Name` et saisissez la valeur de chaque destinataire sur une ligne distincte. Sélectionnez le **Modèle Word** et les **Données du CSV**, puis cliquez sur **Générer les fichiers Word** et **Télécharger le ZIP**.

Par exemple, saisissez `Félicitations, {{Name}} !` dans un modèle de certificat. Avec `Name` comme nom de colonne et une ligne pour `Alex` et une pour `Mina`, vous obtenez deux fichiers Word personnalisés. Les fichiers sont numérotés selon l’ordre des lignes du CSV.

## Préparer le modèle et les données

Enregistrez le modèle en DOCX non chiffré. Vous pouvez placer les champs à remplir dans des paragraphes, des tableaux, des en-têtes ou des pieds de page. Le texte inséré reprend la mise en forme du champ, que vous pouvez définir à l’avance dans Word.

Réservez la première ligne du CSV aux noms des colonnes et donnez un nom distinct à chacune. Respectez les majuscules, les minuscules et les espaces de chaque champ, comme dans `{{First name}}`. Vous pouvez garder les colonnes supplémentaires dans le CSV. Une cellule vide laisse le champ correspondant vide. Enregistrez vos feuilles de calcul en CSV UTF-8 pour conserver les caractères accentués et les caractères non latins. Les valeurs textuelles comme `00123` gardent leurs zéros initiaux.

## Ouvrir et vérifier les fichiers Word générés

Décompressez le ZIP et vérifiez l’un des DOCX générés avant d’envoyer les autres. Le modèle, les données et les fichiers créés restent dans votre navigateur. La [Visionneuse Microsoft Word](../microsoft-word-viewer/) permet d’ouvrir un résultat. Utilisez [Comparer des documents Word](../compare-word-documents/) pour vérifier les différences de texte entre deux fichiers.
