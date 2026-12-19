## Comment supprimer les lignes CSV en double

Collez une plage de tableur ou ouvrez un fichier UTF-8. Vérifiez le séparateur dans l’aperçu, surtout si les données contiennent des virgules décimales. Modifiez la détection automatique si les colonnes semblent incorrectes. Désactivez **La première ligne est un en-tête** si le premier enregistrement contient des données. Les lignes vides sont ignorées, mais les sauts de ligne entre guillemets appartiennent à leur champ.

**Ligne entière** compare tous les champs. Pour trouver des commandes ou contacts répétés, choisissez **Colonnes sélectionnées** et sélectionnez un identifiant de commande ou une adresse e-mail. Sélectionnez plusieurs colonnes pour créer une clé combinée, par exemple un identifiant de commande et un code article. Si un champ sélectionné est vide, la ligne est conservée séparément pour éviter de fusionner des enregistrements sans rapport.

## Quel enregistrement conserver ?

Supposons que les lignes soient `A7,Thé,2`, `B8,Café,1` et `A7,Thé,5`. Les trois lignes entières sont distinctes. En comparant la première colonne et en conservant la dernière occurrence, on obtient `B8,Café,1` puis `A7,Thé,5`. La vue des lignes supprimées contient `A7,Thé,2`. Dernière signifie dernière dans l’entrée : vérifiez l’ordre avant de l’utiliser pour des mises à jour.

La comparaison est exacte. La casse, les espaces et les zéros initiaux comptent. Des valeurs comme `007` et `7` restent distinctes. Utilisez l’[éditeur CSV](/fr/tools/csv-editor/) pour corriger les incohérences avant la comparaison.

## Vérifier et exporter

Passez des lignes conservées aux lignes supprimées pour prévisualiser les dix premières de chaque groupe. La copie ou le téléchargement exporte toutes les lignes du groupe actif dans l’ordre source, avec le même séparateur et l’en-tête facultatif. Les guillemets peuvent changer. Le texte ressemblant à une formule est conservé : importez les fichiers inconnus comme texte dans un tableur.

Le traitement reste dans ce navigateur. La limite est de 256 Kio de texte UTF-8, 100 colonnes et 50 000 cellules, en-tête compris. Pour nettoyer plusieurs exports ensemble, [fusionnez d’abord les fichiers CSV](/fr/tools/merge-csv-files/).
