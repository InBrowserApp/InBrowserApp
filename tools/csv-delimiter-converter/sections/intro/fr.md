## Changer le séparateur d’un fichier CSV sans scinder les cellules

Collez un tableau ou ouvrez un fichier CSV, TSV ou texte. Vérifiez le séparateur d’entrée et le nombre de colonnes. Si le fichier contient des virgules décimales ou plusieurs signes de ponctuation, choisissez vous-même le séparateur d’entrée. La détection automatique peut se tromper, surtout si le tableau ne comporte qu’une ligne ou qu’une colonne. Pour un fichier TSV, le convertisseur utilise la tabulation par défaut, sauf si le fichier indique un autre séparateur ou si vous en choisissez un autre.

Choisissez le séparateur de sortie attendu par l’application de destination. En mode automatique, le convertisseur transforme les fichiers CSV séparés par des virgules en fichiers TSV. Si les champs sont séparés par des tabulations, des points-virgules ou des barres verticales, il utilise des virgules en sortie. Copiez le texte converti ou téléchargez le fichier. Vos données sont traitées localement dans votre navigateur.

## Remplacer les points-virgules par des virgules dans un export Excel

Certains paramètres régionaux utilisent la virgule comme séparateur décimal et le point-virgule pour séparer les colonnes. Par exemple, la ligne `001;"Lee, Sam";12,50` devient `001,"Lee, Sam","12,50"` dans un CSV séparé par des virgules. Le nom et le prix restent chacun dans une seule cellule. Remplacer manuellement toutes les virgules ou tous les points-virgules risque de modifier les valeurs.

Le convertisseur conserve la première ligne, les champs vides, les lignes vides et les sauts de ligne dans les cellules entre guillemets. Il double chaque guillemet droit présent dans le contenu d’un champ entre guillemets. Il peut aussi placer entre guillemets les cellules qui contiennent d’autres séparateurs courants ou des espaces en début ou en fin de champ. Les nombres, les dates et les formules restent sous forme de texte pendant la conversion.

## Que vérifier avant l’importation ?

Les fichiers téléchargés sont encodés en UTF-8. Une directive Excel en début de fichier, comme `sep=;`, définit le séparateur d’entrée et disparaît du résultat. Les fichiers à convertir doivent être encodés en UTF-8 ou en UTF-16. Pour UTF-16, un indicateur d’ordre des octets (BOM) est requis. Si vous choisissez la tabulation en sortie, le convertisseur applique les règles du format CSV pour les guillemets. Vérifiez que votre outil d’importation accepte les champs entre guillemets.

À l’ouverture d’un fichier texte, les tableurs peuvent supprimer les zéros en début de valeur ou exécuter des formules. Importez les identifiants au format texte et vérifiez les valeurs de source incertaine avant de les ouvrir dans un tableur. Utilisez l’[Éditeur CSV](/fr/tools/csv-editor/) pour modifier des cellules, le [Convertisseur CSV / TSV en XLSX](/fr/tools/csv-to-xlsx-converter/) pour créer un classeur Excel ou le [Convertisseur de listes séparées par des virgules](/fr/tools/comma-separated-list-converter/) pour traiter une seule liste.
