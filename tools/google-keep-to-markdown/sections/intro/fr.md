## Exporter les notes Google Keep avec Google Takeout

Dans Google Takeout, désélectionnez tous les produits, sélectionnez Keep et demandez un export ZIP. Téléchargez l’archive et ouvrez-la ici. Vous pouvez aussi sélectionner des fichiers JSON individuels du dossier Keep extrait. Le ZIP est préférable si vos notes contiennent des images ou des enregistrements vocaux.

Recherchez un titre pour vérifier une note, puis copiez le Markdown ou téléchargez un fichier `.md`. Téléchargez le ZIP pour tout le lot. La recherche modifie uniquement l’aperçu. Les fichiers sont traités localement dans votre navigateur.

## Contenu du Markdown

Chaque note reçoit un nom de fichier numéroté pour séparer les notes portant le même titre. Le titre devient un en-tête. Un élément coché devient `- [x] Emporter` et un élément non coché devient `- [ ] Emporter`. La liste conserve l’ordre de l’export JSON. Les libellés, les dates disponibles en UTC et le statut épinglé ou archivé figurent dans les métadonnées YAML.

Les notes archivées sont incluses. Les notes dans la corbeille et les enregistrements illisibles sont ignorés. Le convertisseur utilise le texte brut et les données des listes. La mise en forme enrichie, les rappels, les collaborateurs et les autorisations de partage ne sont pas transférés.

## Déplacer les fichiers dans Obsidian

Extrayez le ZIP téléchargé dans un dossier de votre coffre. Gardez le dossier `media` à côté des fichiers Markdown pour que les liens relatifs fonctionnent. Les images et enregistrements audio pris en charge doivent se trouver dans le même dossier de l’archive que leur note. Un fichier JSON individuel contient des références aux pièces jointes, mais pas leur contenu.

Vérifiez les nombres avant de supprimer les originaux. Si des pièces jointes manquent, cherchez-les dans les autres parties de votre export Takeout. Après avoir réorganisé les dossiers, vous pouvez utiliser le [vérificateur de liens locaux Markdown](../markdown-local-link-checker/) ou l’[aperçu Markdown](../markdown-previewer/) pour examiner une note.
