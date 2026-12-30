## Exporter vos posts X en CSV

Demandez une copie de vos données dans les paramètres de votre compte X (anciennement Twitter). Une fois le téléchargement prêt, extrayez le ZIP sur votre appareil et ouvrez le dossier `data`. Choisissez `tweets.js` ou l’ancien `tweet.js`. Si vous voyez aussi des fichiers comme `tweets-part1.js`, sélectionnez-les ensemble.

Prévisualisez jusqu’à dix posts et téléchargez le CSV complet. Seuls les fichiers de posts sélectionnés sont lus. Le convertisseur n’a besoin ni de votre mot de passe, ni de vos messages directs, ni du dossier de médias. Il lit le JSON dans l’affectation de l’archive sans exécuter le JavaScript.

## Que contient chaque ligne ?

Chaque post lisible devient une ligne. Les premières colonnes affichent l’heure UTC, le texte archivé, les mentions J’aime et les reposts. Par exemple, deux fichiers contenant 80 et 20 posts valides produisent **100 lignes** plus l’en-tête. Les lignes suivent l’ordre de sélection des fichiers puis l’ordre de l’archive. Les posts répétés sont conservés.

Le CSV contient aussi l’ID et le lien du post, la langue, les détails de réponse, les hashtags et les liens web développés lorsqu’ils sont disponibles. Les comptes reflètent la date d’export. Les liens courts restent tels qu’archivés. Les médias et fichiers séparés de posts longs sont exclus. Les entrées sans ID ou champ de texte utilisable sont comptées comme omissions.

## Conserver les longs ID dans Excel

Importez le fichier UTF-8 comme données séparées par des virgules. Définissez les colonnes d’ID de post et de réponse en **Texte** avant le chargement. Une ouverture directe peut arrondir les grands nombres. Les champs pouvant commencer une formule de tableur peuvent recevoir une apostrophe de protection.

Utilisez l’[éditeur CSV](../csv-editor/) pour filtrer les lignes ou l’[outil de masquage de colonnes CSV](../csv-column-redactor/) pour supprimer les colonnes sensibles avant de partager. Vérifiez aussi les données personnelles dans le texte.
