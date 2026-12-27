## Exporter le suivi des modifications de Word vers Excel

Choisissez un fichier Word (`.docx`) qui contient encore des révisions. Recherchez le nom d’un réviseur, une expression ou un type de modification. **Copier la liste** copie les résultats en texte brut. **Télécharger le CSV** enregistre tous les résultats, y compris les lignes qui ne sont pas encore affichées. Ouvrez le CSV dans Excel pour le trier par auteur ou par date. Votre document reste intact sur cet appareil.

Si un réviseur remplace **30 jours** par **45 jours** dans un contrat, Word peut enregistrer la suppression de « 30 jours » et l’insertion de « 45 jours » séparément. Recherchez **jours** pour voir les deux entrées. Un déplacement peut aussi créer deux entrées, l’une à l’emplacement d’origine et l’autre à destination.

## Comprendre la liste des révisions

Chaque ligne correspond à un fragment de texte marqué par le suivi des modifications. Word peut décomposer une seule modification en plusieurs fragments. L’auteur et la date s’affichent tels qu’ils ont été enregistrés et peuvent être absents. La partie du document désigne le nom du fichier interne, par exemple `word/document.xml`. Dans chaque partie, la numérotation des paragraphes commence à un et inclut les paragraphes vides et ceux des cellules de tableau. Elle est indépendante de celle des pages et des listes.

L’outil lit le corps du document, les en-têtes, les pieds de page, les notes de bas de page et les notes de fin. Il ignore la mise en forme, les modifications structurelles comme la suppression d’une ligne de tableau et les commentaires. Une liste vide ne garantit donc pas l’absence de révisions. Pour consulter les remarques des réviseurs, [extrayez les commentaires Word](/fr/tools/word-comment-extractor/).

## Peut-on récupérer les modifications acceptées ?

Lorsque vous acceptez ou refusez une modification puis enregistrez le document, Word supprime généralement la trace de cette révision. Si vous avez les deux versions, [comparez les documents Word](/fr/tools/compare-word-documents/) pour repérer les différences de formulation. Pour préparer une copie à partager, consultez les options de [nettoyage des documents Word](/fr/tools/word-document-cleaner/).

Une apostrophe peut protéger les champs du CSV susceptibles d’être interprétés comme des formules par un tableur. Vérifiez le fichier avant de le partager, car il peut contenir du texte supprimé et le nom des réviseurs.
