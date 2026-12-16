## Comment supprimer les balises HTML

Collez le code source HTML d’un CMS, d’un modèle d’e-mail ou d’une page web, ou ouvrez un fichier local UTF-8 `.html` ou `.htm`. Le texte brut se met à jour pendant la modification. Copiez-le dans une note ou un formulaire, ou téléchargez un fichier TXT UTF-8. Si vous avez copié une sélection mise en forme depuis une page web, utilisez plutôt le [nettoyeur de texte enrichi](/fr/tools/rich-text-cleaner/).

Le convertisseur supprime les balises et décode les références de caractères. Par exemple, `<p>A &amp; <strong>B</strong></p>` devient **A & B**. Les paragraphes restent séparés, `<br>` commence une nouvelle ligne et les listes conservent puces ou numéros. Des tabulations séparent les cellules des tableaux simples. Un bloc `<pre>` conserve ses espaces et ses sauts de ligne.

## Comment conserver les adresses des liens

Par défaut, `<a href="/map">Map</a>` devient **Map**. Activez **Inclure les URL des liens** pour obtenir `Map (/map)`. Les adresses relatives restent relatives. Les images fournissent leur texte alternatif lorsqu’il est disponible. Pour conserver les titres et les mises en relief comme formatage, utilisez le [convertisseur HTML en Markdown](/fr/tools/html-to-markdown-converter/).

## Pourquoi le texte peut-il différer de la page web ?

Le navigateur analyse le code localement sans afficher la page, exécuter de scripts ni demander les ressources liées. Il ignore les scripts, styles, métadonnées du document et éléments portant l’attribut `hidden`. Les règles CSS ne sont pas évaluées, donc un texte masqué par une feuille de style peut apparaître. Le contenu chargé ultérieurement par JavaScript peut manquer. Traitez le résultat comme du texte brut, car un exemple encodé comme `&lt;b&gt;` devient un `<b>` littéral.
