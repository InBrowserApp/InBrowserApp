## Supprimer les espaces superflues sans perdre les sauts de ligne

Collez du texte provenant d’une page web, d’un PDF ou d’un tableur. Par défaut, l’outil supprime les espaces en début et fin de ligne et réduit les suites d’espaces ordinaires à une seule. Ainsi, `Thé   vert` devient `Thé vert`. L’ordre des lignes, les lignes vides et le saut de ligne final sont conservés. Copiez le résultat ou téléchargez un fichier texte UTF-8. Le traitement se fait dans le navigateur.

## Nettoyer les cellules sans décaler les colonnes

Quand vous copiez une plage depuis Excel ou Google Sheets, le presse-papiers sépare généralement les cellules par des tabulations et les lignes par des sauts de ligne. Laissez la conversion des tabulations désactivée pour traiter chaque cellule séparément. Deux tabulations consécutives délimitent toujours une colonne vide. Vous pouvez donc recoller le résultat dans la même plage. Le traitement se fait en texte brut, donc vérifiez l’aperçu si une cellule contient elle-même une tabulation ou un saut de ligne.

Pour transformer le tableau en lignes de texte, convertissez les tabulations en espaces et gardez la réduction des espaces successives activée. Pour ne supprimer que les espaces aux extrémités, désactivez cette réduction et le remplacement des espaces insécables. Vérifiez les retraits et l’alignement dans l’aperçu pour le code ou les données à largeur fixe.

## Pourquoi reste-t-il des espaces après SUPPRESPACE ?

La fonction SUPPRESPACE d’Excel (TRIM en anglais) traite les espaces ordinaires (`U+0020`). Sur le web, une espace insécable (`U+00A0`) maintient souvent un nombre et son unité sur la même ligne. Cet outil peut remplacer cette espace et l’espace fine insécable (`U+202F`) avant de nettoyer les extrémités. Désactivez cette option pour garder ces règles de coupure.

Les autres caractères, notamment les espaces pleine chasse et les marques de largeur nulle, restent intacts. Utilisez le [Vérificateur de caractères invisibles Unicode](../unicode-invisible-character-checker/) pour repérer les marques cachées ou [Supprimer les sauts de ligne](../remove-line-breaks/) pour réunir les phrases coupées.
