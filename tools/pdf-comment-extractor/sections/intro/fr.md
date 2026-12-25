## Exporter les commentaires PDF

Ouvrez un PDF pour voir les notes et réponses écrites dans l’ordre des pages. Recherchez un auteur, une phrase ou un type d’annotation PDF comme `Highlight`. Copiez la liste correspondante en texte ou téléchargez un CSV pour suivre les révisions dans un tableur. Les deux actions incluent tous les résultats, même avant de sélectionner **Afficher plus**.

Par exemple, si plusieurs réviseurs ont laissé des notes sur un contrat, recherchez un nom pour rassembler ses retours. La page 1 est la première page du fichier, même si le numéro imprimé diffère. Les noms d’auteur proviennent du PDF et peuvent être vides.

## Quelles annotations sont incluses ?

L’outil lit le texte brut des notes adhésives, zones de texte et commentaires associés aux surlignages, soulignements, dessins et autres marques de révision. Chaque réponse écrite apparaît séparément. La colonne de type utilise les noms PDF comme `Text` pour une note adhésive et `FreeText` pour une zone de texte. Les copies contextuelles, liens et valeurs de formulaires sont ignorés.

Un surlignage sans note ne contient pas les mots qu’il couvre. Pour copier le texte sous-jacent, utilisez l’[extracteur de texte PDF](/fr/tools/pdf-text-extractor/). Les annotations aplaties dans la page et les commentaires stockés uniquement dans un service de révision en ligne ne peuvent pas être récupérés ici.

## Avant de partager la liste

Votre fichier est traité localement. Vérifiez les notes exportées pour repérer les données privées, y compris les commentaires que votre lecteur peut masquer. Les cellules CSV susceptibles d’être interprétées comme des formules sont précédées d’une apostrophe. Pour ajouter des notes au document d’origine, utilisez [Annoter un PDF](/fr/tools/annotate-pdf/).
