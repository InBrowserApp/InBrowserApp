## Exporter une table attributaire GeoJSON en CSV

Ouvrez un fichier `.geojson` ou `.json`, ou collez un objet GeoJSON Feature ou FeatureCollection. Vérifiez l’aperçu de la table, puis téléchargez un CSV en UTF-8 avec une ligne par entité. Le convertisseur utilise les clés de `properties` pour former les colonnes. Pour exporter la géométrie ou les identifiants définis au niveau de l’entité, ajoutez aussi ces informations à `properties`.

## Conserver les colonnes et les valeurs de toutes les entités

Le convertisseur crée une colonne pour chaque propriété, même si elle n’apparaît que dans certaines entités. Les valeurs absentes et les valeurs null deviennent des cellules vides. Les tableaux et les objets sont enregistrés sous forme de texte JSON dans une seule cellule. Les chaînes contenant des virgules, des guillemets ou des sauts de ligne sont entourées de guillemets pour que le CSV s’ouvre correctement sous forme de tableau. Les identifiants numériques comportant de nombreux chiffres conservent tous leurs chiffres dans le CSV.

## Ouvrir le CSV dans un tableur ou un SIG

Utilisez le CSV dans Excel, LibreOffice, QGIS ou un script de traitement des données. Dans un tableur, importez les colonnes d’identifiants en tant que texte pour conserver tous leurs chiffres. L’aperçu montre les premières lignes pour une vérification rapide. Le fichier est créé dans votre navigateur et contient toutes les lignes.

Lorsqu’un nom de propriété ou une valeur textuelle ressemble à une formule de tableur, le CSV ajoute par défaut une apostrophe devant ce texte. Décochez **Traiter les formules comme du texte** pour exporter le texte d’origine.
