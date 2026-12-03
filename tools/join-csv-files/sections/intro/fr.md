## Comment joindre deux fichiers CSV sur une colonne commune

Ouvrez les deux fichiers CSV et choisissez dans chacun la colonne de correspondance. Les en-têtes peuvent avoir des noms différents, par exemple `SKU` dans une liste de prix et `Product code` dans un export de stocks. Placez les en-têtes dans la première ligne non vide de chaque fichier. Cliquez sur **Joindre les fichiers** pour combiner les enregistrements.

Les valeurs des colonnes choisies doivent correspondre exactement. Ainsi, `0012` et `12` sont des clés distinctes. Les clés vides restent sans correspondance. Essayez l’exemple de tarifs et de stocks pour voir un produit avec une ligne de stock correspondante, un produit sans ligne de stock et du stock pour un produit absent de la liste de prix.

## Conserver les correspondances et repérer les lignes manquantes

La vue **Avec correspondance** affiche les lignes combinées. Les vues **Premier fichier uniquement** et **Deuxième fichier uniquement** affichent les lignes sans correspondance dans l’autre fichier. **Toutes les lignes** affiche les lignes avec et sans correspondance. Le téléchargement contient toutes les lignes de la vue sélectionnée, même si l’aperçu n’en affiche que les premières.

Le rapport regroupe les colonnes de correspondance en une seule colonne clé et indique le statut de correspondance. Il conserve les autres colonnes des deux fichiers et donne des noms distincts aux en-têtes identiques. Si une clé se répète, chaque paire de lignes qui correspondent donne une ligne dans le rapport. Par exemple, une ligne de prix et deux lignes de stock pour la même référence produit donnent deux lignes combinées.

## Ouvrir le CSV dans un tableur

Le fichier téléchargé est un CSV en UTF-8 que vous pouvez importer dans Excel, Google Sheets ou LibreOffice. Importez les colonnes d’identifiants au format texte pour conserver les zéros initiaux. Les deux fichiers sont traités dans votre navigateur.
