## Comment exporter des articles WordPress en Markdown

Dans le tableau de bord WordPress, ouvrez **Outils → Exporter**. Sélectionnez tout le contenu, les articles ou les pages, puis téléchargez le fichier d’export. WordPress appelle ce format XML **WXR** (WordPress eXtended RSS). Si vous recevez un ZIP, décompressez-le et ouvrez un fichier XML à la fois. Pour un site volumineux, exportez les articles par plage de dates.

Recherchez un titre pour prévisualiser le code source Markdown d’un article ou d’une page. Copiez-le, téléchargez un fichier `.md` ou enregistrez tous les fichiers convertis dans un ZIP. La recherche modifie uniquement la liste de l’aperçu.

## Que contient chaque fichier ?

L’en-tête YAML conserve le titre, le type de contenu, le slug d’origine, la date de publication, les catégories et les étiquettes lorsque ces données sont disponibles. Par exemple, un article dont le slug est `river-walk` peut donner le fichier `1-river-walk.md`. Le préfixe numérique distingue les fichiers qui partagent le même slug.

Le convertisseur reprend les titres, les listes, les mises en évidence, les liens et le code du contenu enregistré. Un titre comme `<h2>Itinéraire</h2>` devient `## Itinéraire`. Vérifiez à la main les codes courts, les blocs personnalisés, les tableaux et les contenus intégrés. Le convertisseur ne peut ni exécuter les extensions WordPress ni reproduire un thème.

## Quels éléments sont exclus du ZIP ?

Seuls les articles et les pages publiés sans mot de passe sont inclus. Les brouillons, les articles privés, les fichiers joints et les types de publication personnalisés sont comptés parmi les éléments ignorés. Les commentaires, les mots de passe et les champs personnalisés sont exclus.

Les liens vers les images pointent toujours vers leur emplacement d’origine. Sauvegardez les médias séparément avant de fermer le site. Vérifiez le Markdown et les liens avant de publier le fichier ou de l’ouvrir dans une visionneuse qui charge les images distantes. Utilisez le [vérificateur de liens locaux Markdown](/fr/tools/markdown-local-link-checker/) après avoir déplacé les fichiers ou le [convertisseur HTML vers Markdown](/fr/tools/html-to-markdown-converter/) pour un seul extrait HTML.
