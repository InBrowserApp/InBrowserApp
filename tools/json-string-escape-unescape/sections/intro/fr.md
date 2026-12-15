## Comment échapper du texte pour JSON ?

Saisissez ou collez le contenu dans **Texte brut**. Le champ **Chaîne JSON** affiche une valeur complète entre guillemets doubles, prête à coller après une clé comme `"message":`. Par exemple, `Elle a dit "Bonjour".` devient `"Elle a dit \"Bonjour\"."`. Cliquez sur **Copier la chaîne** pour copier exactement ce qui s’affiche. Le texte reste dans cet onglet du navigateur et l’outil ne l’enregistre pas.

Un guillemet double devient `\"`, une barre oblique inverse devient `\\`, un saut de ligne devient `\n` et une tabulation devient `\t`. Le chemin Windows `C:\notes\plan.txt` devient `"C:\\notes\\plan.txt"`. Doubler les barres obliques inverses évite que le premier `\n` du chemin soit interprété comme un saut de ligne. Les lettres et les émojis peuvent figurer tels quels dans une chaîne JSON.

## Comment déséchapper une chaîne JSON ?

Collez dans **Chaîne JSON** une valeur tirée d’un journal ou d’une réponse d’API. Vous pouvez inclure les guillemets doubles qui délimitent la chaîne ou coller uniquement le texte qu’ils encadrent. Les deux saisies `"première\nseconde"` et `première\nseconde` donnent le même texte sur deux lignes. Le bouton **Copier le texte** copie ces lignes sans les guillemets extérieurs.

L’outil décode un seul niveau d’échappement à la fois. Par exemple, `"première\\nseconde"` donne une seule ligne, `première\nseconde`, avec une barre oblique inverse suivie de la lettre `n`. En cas d’erreur, recherchez une séquence d’échappement incomplète, un saut de ligne ou un guillemet double non échappé. Une séquence d’échappement Unicode comme `\u00E9` nécessite quatre chiffres hexadécimaux.

## Comment insérer un document JSON dans une autre valeur JSON ?

Certaines API attendent une chaîne contenant un document JSON entier. Collez `{"id":42}` dans **Texte brut** pour obtenir `"{\"id\":42}"`. L’outil traite le document comme du texte et conserve les espaces, les sauts de ligne et l’écriture des nombres. Il ne valide pas le document interne et ne modifie pas sa mise en forme.

Utilisez le [Formateur JSON](/fr/tools/json-formatter/) pour vérifier et indenter un objet ou un tableau entier. Pour représenter les lettres par leurs points de code Unicode, comme `U+00E9`, utilisez [Échappement / Désechappement Unicode](/fr/tools/unicode-escape-unescape/).
