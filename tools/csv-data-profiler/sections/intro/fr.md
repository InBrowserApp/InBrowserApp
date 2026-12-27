## Vérifier un CSV avant importation

Collez des cellules d’un tableur ou ouvrez un fichier CSV ou TSV en UTF-8. Confirmez le séparateur et désactivez l’option d’en-tête si la première ligne contient des données. Le profil couvre toutes les lignes acceptées, jusqu’à 256 KiB, 100 colonnes et 50 000 cellules, en-têtes compris. Les lignes vides sont ignorées. Une ligne contenant des séparateurs mais aucune valeur est comptée.

## Valeurs distinctes et valeurs présentes une fois

Une colonne contient `A7`, `B8`, `A7` et une cellule vide. Le nombre de cellules vides est **1 sur 4 (25 %)**. Il y a **2 valeurs distinctes**, car A7 ne compte qu’une fois dans ce total. Une seule valeur apparaît une fois : **B8**. Développez la colonne pour voir les cinq valeurs non vides les plus fréquentes ; les égalités suivent l’ordre de première apparition.

Les valeurs sont comparées comme texte exact. `01` et `1` diffèrent, tout comme les majuscules et les minuscules. Les espaces sont conservés : une cellule ne contenant que des espaces n’est donc pas vide. Les chaînes `NULL` et `N/A` sont aussi comptées comme texte.

## Cette colonne peut-elle servir de clé ?

Avant de [joindre des fichiers CSV](/fr/tools/join-csv-files/), vérifiez si le nombre de valeurs distinctes égale le nombre de lignes de données. Chaque ligne possède alors une valeur non vide différente dans cette colonne. Des identifiants répétés peuvent être valides dans un historique de commandes. Examinez-les dans l’[éditeur CSV](/fr/tools/csv-editor/) avant de [supprimer les doublons](/fr/tools/csv-duplicate-remover/).

Copiez ou téléchargez le résumé pour partager les comptes sans exemples de valeurs. Le rapport contient les noms de colonnes : vérifiez qu’ils ne révèlent pas d’informations sensibles avant de le partager.
