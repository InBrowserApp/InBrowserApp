## Extraire les liens hypertextes d’un document Word

Choisissez un fichier `.docx` non chiffré de 32 Mio maximum. Recherchez un domaine, une expression ou une partie du document. Copiez une destination, toutes les destinations correspondantes sur des lignes séparées ou téléchargez les lignes correspondantes en CSV. L’original reste inchangé.

Par exemple, un contrat peut afficher **Voir les conditions** alors que la destination est `https://example.org/terms`. Recherchez `example.org` pour examiner chaque référence avant publication. Les liens répétés restent séparés pour retrouver chaque occurrence.

## Trouver un lien dans Word

La partie du document est le nom interne du fichier. Le texte principal se trouve généralement dans `word/document.xml`. Un en-tête comme `word/header1.xml` est lu une fois même s’il apparaît sur plusieurs pages. Les paragraphes sont numérotés à partir de 1 dans chaque partie, y compris les paragraphes vides et cellules de tableau. Ils décrivent la structure enregistrée, pas les numéros de pages imprimés.

## Quels liens sont inclus ?

L’extracteur lit les liens hypertextes Word standards dans le texte principal, les tableaux, en-têtes, pieds de page, notes de bas de page et de fin. Une destination comme `#Appendix` pointe vers un signet du même document. Les liens e-mail conservent `mailto:` et les chemins relatifs restent relatifs.

Les URL en texte brut, codes de champ, liens directement attachés aux images ou formes et textes supprimés sont exclus. Pour les adresses visibles, collez le texte dans l’[extracteur d’URL](/fr/tools/url-extractor/). Pour les notes de révision, utilisez l’[extracteur de commentaires Word](/fr/tools/word-comment-extractor/).

Le navigateur ne visite ni ne valide les destinations. Vérifiez-les avant utilisation. L’export CSV peut ajouter des apostrophes pour empêcher l’exécution de formules dans un tableur. Copiez directement une destination pour conserver son texte d’origine.
