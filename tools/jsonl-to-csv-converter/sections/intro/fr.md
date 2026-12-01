## Convertir des données JSON Lines en CSV

Collez vos données JSON Lines (JSONL ou NDJSON) ou ouvrez un fichier UTF-8 depuis votre appareil. Placez un objet JSON par ligne. Choisissez un séparateur, cliquez sur **Convertir en CSV**, puis copiez ou téléchargez le résultat pour l’utiliser dans Excel, Google Sheets ou un autre outil. La conversion se fait dans votre navigateur.

## Comment les enregistrements deviennent des lignes

Chaque objet donne une ligne. Les clés de tous les enregistrements deviennent des en-têtes de colonne dans leur ordre d’apparition. Un champ qui apparaît plus loin dans le fichier a donc sa propre colonne. Les champs absents et les valeurs JSON `null` donnent des cellules vides. Les lignes vides sont ignorées. Les objets et tableaux imbriqués restent au format JSON dans une seule cellule pour que vous puissiez les relire sous forme de données structurées.

Si le premier enregistrement contient `id` et `status` et le second `id` et `tags`, le CSV comporte les colonnes `id`, `status` et `tags` dans cet ordre. La cellule `tags` de la première ligne est vide. Sur la seconde ligne, la cellule `status` est vide et la cellule `tags` peut contenir le tableau complet `["beta","mobile"]`.

## Ouvrir le CSV dans un tableur

Utilisez une virgule pour le format CSV standard, un point-virgule si vos paramètres d’importation l’exigent ou une tabulation pour obtenir des valeurs séparées par des tabulations. Laissez l’option **Protéger contre les formules** activée si vous ouvrez des données dont la source n’est pas fiable. Elle ajoute une apostrophe au début des cellules de texte et des en-têtes que votre tableur pourrait interpréter comme des formules. Désactivez-la si le système de destination a besoin du texte d’origine.
