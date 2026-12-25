## Combien de caractères dans un SMS ?

Collez un brouillon pour voir son encodage et le nombre estimé de segments. Un téléphone peut afficher plusieurs segments comme un seul message, tandis que votre fournisseur peut facturer chaque segment.

| Encodage         | Un SMS | Chaque segment d’un SMS plus long |
| ---------------- | -----: | --------------------------------: |
| GSM-7            |    160 |                               153 |
| Unicode (UTF-16) |     70 |                                67 |

Les limites sont exprimées en unités encodées. Un message plus long nécessite un en-tête dans chaque segment pour que le téléphone puisse les assembler. Par exemple, 161 lettres anglaises simples occupent deux segments et laissent 145 unités dans le second.

## Pourquoi un emoji ou une apostrophe typographique change le compte

La plupart des lettres anglaises, chiffres et espaces utilisent une unité GSM-7. Les caractères d’extension comme `€`, `^`, `{` et `}` en utilisent deux. Après 159 répétitions de `A`, `€` nécessite deux segments.

Un caractère hors GSM-7 fait passer tout le brouillon en Unicode. Par exemple, remplacer l’apostrophe droite par `’` dans un message anglais de 80 caractères peut faire passer de un à deux segments. Chaque caractère chinois de `你好` utilise une unité UTF-16. L’emoji 🙂 en utilise deux, et un emoji composé peut en utiliser davantage.

Sélectionnez un caractère affiché pour trouver sa première occurrence. Le compteur présente jusqu’à six exemples distincts. Pour les espaces invisibles, utilisez le [Vérificateur de caractères invisibles Unicode](/fr/tools/unicode-invisible-character-checker/).

## Ce que comprend l’estimation

Le compteur garde ensemble les caractères de deux unités et compte chaque saut de ligne de l’éditeur une fois. Il utilise l’alphabet GSM par défaut et compte Unicode en unités UTF-16, en répartissant un point de code à la fois. Les fournisseurs peuvent traiter différemment les emojis composés, remplacer la ponctuation, ajouter un texte de désinscription ou utiliser d’autres en-têtes. Vérifiez le message final auprès de votre fournisseur avant un envoi groupé.
