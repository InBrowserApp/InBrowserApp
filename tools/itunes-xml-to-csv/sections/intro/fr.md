## Exporter une bibliothèque ou une playlist au format XML

Dans Musique sur Mac, choisissez **Fichier → Bibliothèque → Exporter la bibliothèque**. Pour une seule playlist, sélectionnez-la, choisissez **Fichier → Bibliothèque → Exporter la playlist** et sélectionnez le format XML. Vous pouvez aussi ouvrir une ancienne sauvegarde du fichier iTunes Music Library.xml. Si vous avez une base de données iTunes .itl ou un paquet .musiclibrary, exportez-le d’abord au format XML.

Choisissez le fichier XML, vérifiez les morceaux dans l’aperçu et téléchargez le CSV. Vous n’avez besoin ni de vous connecter ni de disposer des fichiers audio. Pour une playlist M3U ou M3U8, utilisez le [convertisseur M3U en CSV](../m3u-to-csv-converter/).

## Pourquoi le nombre de lignes peut-il varier ?

Si vous choisissez tous les morceaux, le CSV contient une ligne par entrée du dictionnaire Tracks, dans l’ordre du XML. Pour une playlist, les lignes suivent l’ordre des identifiants des morceaux. Par exemple, les identifiants 42, 7 et 42 donnent trois lignes pour seulement deux morceaux distincts. Les références aux morceaux introuvables sont comptées puis ignorées. Pour les playlists intelligentes, le convertisseur reprend les éléments enregistrés dans le fichier sans réappliquer les règles.

## Lire le CSV dans Excel

Triez les morceaux par nombre d’écoutes pour retrouver vos titres les plus écoutés ou par date d’ajout pour voir les nouveautés de votre bibliothèque. Un champ vide indique une donnée absente de l’export. Une note de 80 sur l’échelle de 0–100 correspond à quatre étoiles sur cinq. La durée est exprimée en millisecondes, donc 180000 correspond à trois minutes.

Importez le CSV en UTF-8 avec la virgule comme séparateur et traitez les identifiants comme du texte. Une apostrophe protège les cellules qui ressemblent à des formules. Les chemins locaux sont exclus, mais votre historique d’écoute peut révéler des informations personnelles. Vérifiez le fichier avant de le partager ou [convertissez le CSV en classeur Excel](../csv-to-xlsx-converter/).
