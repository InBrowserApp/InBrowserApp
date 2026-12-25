## Comment extraire des liens HTML

Collez la source d’un article, d’un menu de navigation ou d’un modèle d’e-mail, ou ouvrez un fichier HTML UTF-8 de 2 MiB maximum. L’outil liste les liens dans l’ordre du document, doublons compris. Il lit le balisage localement sans charger d’images, exécuter de scripts ni ouvrir les liens.

Utilisez **Copier les URL** pour obtenir une destination par ligne. Choisissez **Télécharger le CSV** pour examiner les destinations, textes de liens et valeurs `rel` dans un tableur. Les liens répétés permettent de comparer les libellés d’une même destination.

## Convertir les liens relatifs en URL complètes

Par exemple, collez ce lien et saisissez `https://example.org/docs/start` comme URL de la page d’origine.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

La destination est `https://example.org/prices`, le texte du lien est `Pricing` et la relation est `nofollow`. Si le premier `<base href>` du HTML est valide, il est prioritaire. Sans adresse de base, les liens relatifs restent relatifs.

## Quels liens sont inclus ?

L’outil lit les valeurs `href` non vides des éléments `<a>` et `<area>`. Il inclut les liens Web, fragments, liens e-mail et téléphone. Il ignore les autres schémas comme `javascript:` et `data:`. Les liens d’image peuvent utiliser le texte alternatif. Les libellés proviennent de la source et peuvent différer de la page affichée.

Les liens créés uniquement par des scripts sont absents du HTML statique. Pour le texte brut ou Markdown, utilisez [Extraire les URL d’un texte](/fr/tools/url-extractor/). Pour lire les paragraphes environnants, utilisez [Convertisseur HTML en texte](/fr/tools/html-to-text-converter/).
