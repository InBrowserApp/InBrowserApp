## Insérer des sauts de ligne selon le nombre de caractères

Collez du texte brut et choisissez la longueur des lignes. Les **sauts de ligne fixes** restent en place après la copie ou le téléchargement du fichier UTF-8. Sur un écran étroit, l’aperçu défile horizontalement pour que chaque ligne affichée corresponde à une ligne du résultat.

Essayez 72 caractères pour le corps d’un message de commit Git, 78 pour un courriel en texte brut ou 80 pour un README. Ces valeurs sont indicatives. Le comptage se fait par caractères visibles (grappes de graphèmes). Une lettre accentuée ou un emoji familial peut compter pour un seul caractère malgré plusieurs points de code. Un caractère large peut occuper deux colonnes dans un terminal.

## Où le texte est-il coupé ?

Avec une limite de 9 caractères, `one two three` donne `one two` sur la première ligne et `three` sur la seconde. Les coupures se font de préférence aux espaces ou aux tabulations. Ces caractères sont supprimés aux extrémités de chaque ligne et les suites sont remplacées par une seule espace. Cela peut modifier les retraits du code source ou l’alignement des tableaux.

Les sauts existants sont conservés par défaut. Pour un paragraphe copié depuis un PDF, activez la jonction des lignes. Chaque saut isolé devient une espace et les lignes vides entre les paragraphes sont préservées.

Pour garder une URL ou un identifiant sur une ligne à part, désactivez la coupure des mots longs. Cette ligne peut alors dépasser la limite. Pour retirer les sauts sans en ajouter, utilisez [Supprimer les sauts de ligne](../remove-line-breaks/). Pour envoyer un long message en plusieurs parties, utilisez le [diviseur de texte](../text-splitter/).
