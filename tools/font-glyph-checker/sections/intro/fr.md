## Tester une police avec le texte prévu

Repérez les caractères chinois, les kanas japonais, les accents et les symboles manquants avant de valider une épreuve imprimée ou de publier une police web. Ouvrez un fichier TTF, OTF, WOFF ou WOFF2 et collez le texte définitif. Le fichier de police et le texte sont lus dans votre navigateur.

## Rechercher et copier les caractères manquants

Avec **Choisir un fichier de police**, ouvrez le fichier exact qui sera livré, par exemple la version WOFF2 à jeu de caractères réduit utilisée sur votre site. Collez votre texte dans **Texte à vérifier** ou choisissez **Insérer un texte d’exemple** pour tester plusieurs systèmes d’écriture et des symboles.

Chaque caractère manquant apparaît une seule fois dans le résultat, avec son point de code Unicode et son nombre d’occurrences. Sélectionnez **Copier les caractères manquants** pour les tester dans une deuxième police ou transmettre la liste à l’équipe de création. Par exemple, si `漢` figure deux fois dans le texte et que la police ne contient aucune correspondance, le résultat affiche `U+6F22` et deux occurrences.

## Comprendre la couverture et les polices de substitution

L’outil recherche les points de code Unicode dans la table de correspondance de la police sélectionnée. Les espaces, les caractères de contrôle et les caractères ignorables par défaut, comme les sélecteurs de variante, sont ignorés. Un accent combinatoire est vérifié en tant que point de code distinct lorsqu’il apparaît séparément dans le texte.

Un navigateur ou un éditeur peut afficher un caractère manquant à l’aide d’une police de substitution. Le rapport vous aide à repérer ces omissions. Vérifiez ensuite une épreuve dans la mise en page réelle pour contrôler les ligatures, les séquences d’emojis, les variations et les autres effets de composition des glyphes.
