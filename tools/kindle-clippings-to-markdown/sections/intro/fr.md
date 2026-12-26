## Exporter les surlignements et notes Kindle en Markdown

Si votre Kindle stocke un fichier `My Clippings.txt`, branchez-le en USB et cherchez dans le dossier documents. Copiez le fichier sur votre ordinateur, puis ouvrez-le ici. Son nom peut varier selon la langue de l’appareil. Vous pouvez aussi commencer en collant quelques entrées complètes.

Choisissez un livre ou gardez tous les livres sélectionnés. Copiez le Markdown dans une note ou enregistrez le fichier `.md` dans un coffre Obsidian. Pour vérifier le rendu, collez le résultat dans l’[aperçu Markdown](/fr/tools/markdown-previewer/).

## Comment les entrées sont regroupées

Chaque bloc commence par la ligne du livre, suivie d’une ligne commençant par un tiret qui contient généralement une position et une date. Dix signes égal (`==========`) séparent les entrées. Par exemple, un extrait intitulé `Field Notes (A. Reed)` contenant `Look for the tide line.` produit le titre `## Field Notes (A. Reed)`, les métadonnées d’origine sous forme d’élément de liste et la citation `> Look for the tide line.`.

La ligne complète du livre, avec l’auteur s’il est présent, détermine le groupe. Les livres apparaissent dans leur ordre de première apparition. Pour chaque livre, l’ordre du fichier, les doublons et les signets sans texte sont conservés. Les métadonnées restent dans leur langue d’origine : changer la langue de l’appareil n’impose donc pas de traduire les dates ou les positions.

## Pourquoi un surlignement peut manquer

Vérifiez d’abord le fichier source. Il peut être antérieur à vos derniers surlignements ou contenir un avis de limite d’extraits fixé par l’éditeur. Le convertisseur lit uniquement ce fichier local et ne peut ni récupérer le texte manquant ni synchroniser votre compte Amazon. Un carnet exporté en HTML ou un tableau CSV utilise un autre format.

Si un bloc n’a pas de titre ou de ligne de métadonnées, vérifiez les numéros de blocs indiqués dans le fichier d’origine. Comptez les blocs non vides à partir de 1. Les signes de ponctuation Markdown sont échappés si nécessaire pour éviter qu’ils ne deviennent du formatage. Vérifiez vos notes privées avant de partager un fichier ou de le [convertir en PDF](/fr/tools/markdown-to-pdf-converter/).
