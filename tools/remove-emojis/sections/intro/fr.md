## Comment supprimer les émojis d’un texte

Collez un message, une légende de réseau social ou un titre de produit. Le texte nettoyé se met à jour pendant la saisie. Copiez-le dans votre document ou formulaire. Le texte reste dans votre navigateur.

Par défaut, `Pause☕café` devient `Pausecafé`. Activez l’espacement des mots pour obtenir `Pause café`. Cette option ajoute une espace lorsqu’une suite d’émojis sépare des lettres ou des chiffres. Elle conserve les espaces, tabulations et sauts de ligne existants. Par exemple, si un émoji est entouré de deux espaces, les deux restent après sa suppression.

## Pourquoi certains émojis contiennent plusieurs caractères

Un drapeau comme 🇯🇵 utilise deux indicateurs régionaux. Dans 👩🏽‍💻, un modificateur de teint et un caractère de liaison sans chasse combinent une personne et un ordinateur en un seul symbole. L’outil supprime ces séquences ensemble. Il supprime aussi les émojis de touches comme 1️⃣ tout en conservant les chiffres ordinaires, # et *.

## Que reste-t-il dans le texte ?

Certains caractères peuvent apparaître sous forme de texte ou d’émoji. Les caractères simples © et ♥ sont conservés. Leurs formes émoji ©️ et ♥️ contiennent un sélecteur de présentation invisible et sont supprimées. Une émoticône textuelle comme `:-)` reste inchangée. La reconnaissance des nouveaux émojis dépend de la version Unicode du navigateur.

Pour examiner les marques de formatage invisibles, utilisez le [vérificateur de caractères Unicode invisibles](../unicode-invisible-character-checker/). Pour comparer l’original et le texte nettoyé ligne par ligne, utilisez [Text Diff](../text-diff/).
