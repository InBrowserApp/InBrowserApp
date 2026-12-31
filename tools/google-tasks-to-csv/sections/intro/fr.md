## Exporter Google Tasks vers Excel ou Google Sheets

Dans [Google Takeout](https://takeout.google.com/), désélectionnez tous les produits, sélectionnez Google Tasks et créez une exportation. Téléchargez l’archive et décompressez-la, puis ouvrez ici le fichier `Tasks.json` du dossier Tasks. Vérifiez l’aperçu et téléchargez le CSV. La conversion s’effectue dans votre navigateur sans accéder à votre compte Google.

## Comment les listes et les sous-tâches apparaissent dans le tableau

Chaque tâche occupe une ligne, dans l’ordre du fichier. Par exemple, si « Réserver une salle » est une sous-tâche de « Organiser un atelier », les deux figurent dans la feuille de calcul. Sur la ligne de la sous-tâche, la colonne `Parent task` indique « Organiser un atelier ». Le convertisseur recherche l’identifiant de la tâche parente dans la même liste. Si cette tâche est absente ou si son identifiant est ambigu, le titre reste vide et l’identifiant est tout de même exporté.

Les en-têtes du CSV sont en anglais. Les codes d’état tels que `needsAction` et `completed` sont conservés. Le fichier inclut les tâches terminées ainsi que les tâches supprimées ou masquées présentes dans l’export. Filtrez les colonnes `Deleted` et `Hidden` pour exclure ces dernières. Les entrées sans titre, sans notes et sans identifiant sont ignorées.

## Échéances et heures de début prévues

L’échéance et le début prévu peuvent différer. Le CSV sépare les colonnes `Due` et `Scheduled start`. Le début marqué comme actuel est retenu ou, à défaut, le premier début disponible. Les dates conservent leurs fuseaux horaires d’origine. Le fichier reflète les données au moment de l’exportation et ne recrée pas les rappels récurrents.

Importez le CSV en UTF-8 et choisissez le format texte pour les colonnes d’identifiants et de dates afin d’éviter les conversions automatiques. Une apostrophe précède les valeurs susceptibles d’être interprétées comme des formules. Vérifiez les notes privées dans l’[éditeur CSV](/fr/tools/csv-editor/) avant de partager le fichier ou [convertissez le CSV en XLSX](/fr/tools/csv-to-xlsx-converter/) pour obtenir un classeur Excel.
