## Comment inverser du texte

Collez le texte et choisissez ce que vous souhaitez inverser. Le résultat est actualisé pendant la saisie. Utilisez **Copier le résultat** pour le coller dans un document ou un tableur. Le texte reste dans votre navigateur.

- **Tout le texte** est lu du dernier caractère au premier, sauts de ligne compris. Par exemple, `Hello!` devient `!olleH`.
- **Caractères de chaque ligne** écrit chaque ligne à l’envers sans la déplacer. Utilisez cette option pour une colonne de chaînes courtes.
- **Ordre des mots de chaque ligne** transforme `one two three` en `three two one`. Les mots sont des groupes de caractères sans espace. La ponctuation suit le mot tandis que les espaces, y compris les tabulations et espaces répétés, restent dans leur ordre.
- **Ordre des lignes** place la dernière ligne en premier. Inversez par exemple un journal pour lire d’abord l’entrée la plus ancienne. Les lignes vides et les doublons sont conservés. Dans ce mode, un saut de ligne final reste à la fin.

## Que deviennent les émojis et le texte de droite à gauche ?

L’inversion des caractères utilise les limites de graphèmes Unicode du navigateur. Une lettre et son accent combiné, ou un émoji avec une couleur de peau, se déplacent généralement ensemble. Les champs de texte normalisent les fins de ligne en LF.

L’inversion modifie l’ordre des caractères enregistrés. Le navigateur applique toujours les sens de lecture habituels aux textes mêlant arabe, hébreu, alphabet latin et chiffres.

Pour classer une liste par ordre alphabétique, utilisez le [trieur de lignes de texte](/fr/tools/text-line-sorter/). Pour placer les éléments dans un ordre aléatoire, essayez le [mélangeur de liste](/fr/tools/list-randomizer/).
