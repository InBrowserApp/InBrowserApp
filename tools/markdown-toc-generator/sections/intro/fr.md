## Comment générer une table des matières Markdown

Collez un README ou ouvrez un fichier Markdown local. La liste de liens se met à jour à mesure que vous modifiez le document. Copiez la table des matières et collez-la près du début du document Markdown. Les titres H1 sont exclus par défaut pour laisser le titre du document en dehors de la liste. Limitez les titres au niveau H3 pour obtenir un aperçu plus court d’un long document. Votre Markdown reste dans votre navigateur.

```markdown
- [Getting started](#getting-started)
  - [Install](#install)
  - [Configure](#configure)
- [FAQ](#faq)
```

## Comment fonctionnent les liens vers les titres sur GitHub

Les entrées reprennent le texte des titres qui commencent par # ou qui sont soulignés par des signes égal ou des tirets. Les titres situés dans des blocs de code délimités sont ignorés. Les liens au format GitHub conservent les lettres non latines et ajoutent un suffixe numérique aux ancres répétées. Quand vous changez les niveaux de titre affichés, les liens pointent toujours vers les mêmes sections. Régénérez la liste après avoir renommé ou réorganisé les titres.
