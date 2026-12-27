## Transformer une liste de lecture en feuille de calcul

Ouvrez un fichier M3U ou M3U8 en UTF-8 pour examiner les dix premières entrées. Téléchargez le CSV pour trier les pistes par durée, vérifier les chemins en double ou comparer les groupes de chaînes dans Excel ou LibreOffice. Chaque ligne non vide ne commençant pas par `#` fournit un emplacement. L’ordre et les répétitions sont conservés.

Par exemple, si `#EXTINF:183,Evening walk` est suivi de `Music/walk.flac`, la ligne contient le titre Evening walk, ce chemin relatif et une durée de 183 secondes. Un chemin sans métadonnées laisse le titre et la durée vides. Utilisez le [convertisseur de chemins M3U](/fr/tools/m3u-path-converter/) pour modifier les dossiers après déplacement des fichiers.

## Quels champs IPTV sont inclus ?

Le CSV comporte sept colonnes. `title`, `location`, `group` et `duration_seconds` sont suivis de `tvg-id`, `tvg-name` et `tvg-logo`. Les titres peuvent contenir des virgules. Une durée négative comme `-1` signifie que la longueur est inconnue et laisse la durée vide. Les URL des logos sont exportées comme texte.

Le convertisseur lit `group-title` sur une entrée et prend en charge `#EXTGRP` pour une série de chaînes. Une directive de groupe vide ou un titre explicite met fin au groupe précédent. Les options du lecteur et autres commentaires sont omis. Un manifeste HLS avec des directives `#EXT-X-` décrit un flux et ne peut pas être converti ici. Une chaîne d’une liste ordinaire peut toutefois pointer vers une URL HLS.

## Ouvrir le CSV dans Excel

Importez le CSV en UTF-8 avec la virgule comme séparateur. Définissez les colonnes d’identifiant et d’emplacement comme texte pour garder les zéros initiaux et éviter les conversions automatiques. Les cellules ressemblant à des formules sont protégées par une apostrophe. Vérifiez les chemins privés et jetons d’accès avant partage. Les fichiers restent dans le navigateur et aucune adresse média n’est contactée.

Utilisez l’[éditeur CSV](/fr/tools/csv-editor/) pour supprimer les colonnes sensibles ou le [convertisseur CSV en XLSX](/fr/tools/csv-to-xlsx-converter/) pour créer un classeur.
