## Convertir des lignes CSV en instructions SQL INSERT

Collez vos données ou ouvrez un fichier CSV ou TSV local encodé en UTF-8. Choisissez SQLite ou PostgreSQL, indiquez la table cible et sélectionnez **Générer le SQL**. Le convertisseur accepte les virgules, les points-virgules et les tabulations. Si la détection automatique choisit un autre séparateur, sélectionnez le vôtre manuellement. Affichez les instructions `INSERT` générées, copiez-les ou téléchargez un fichier `.sql`. La conversion se fait dans votre navigateur.

## Faire correspondre les données à une table existante

Saisissez le nom de la table tel qu’il apparaît dans la base de données. Vous pouvez aussi préciser son schéma, par exemple `public` dans PostgreSQL. Si la première ligne du CSV contient les noms des colonnes, ces noms déterminent la colonne qui reçoit chaque champ. Si le fichier ne comporte aucun en-tête, désactivez cette option et disposez les champs dans l’ordre des colonnes de la table cible. Tous les enregistrements de données doivent contenir le même nombre de champs.

## Conserver le texte et gérer les champs vides

Le convertisseur place chaque champ entre apostrophes et échappe les caractères spéciaux lorsque c’est nécessaire. Cela s’applique aux valeurs comme `0012`, aux noms comme `O'Connor` et au texte qui contient des sauts de ligne. Les types des colonnes cibles déterminent la manière dont la base de données stocke les valeurs. Dans une colonne de texte, `0012` conserve ses zéros initiaux. Par défaut, les champs vides deviennent des chaînes vides. Activez **Insérer NULL pour les champs vides** pour insérer la valeur SQL `NULL` à la place.
