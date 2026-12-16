## Convertir du texte en binaire et inversement

Saisissez du contenu dans l’un des champs. Le texte devient une suite d’octets UTF-8 écrits en zéros et en uns. Collez une chaîne binaire pour la décoder dans l’autre sens. Utilisez **Supprimer les espaces** pour une chaîne continue ou **Grouper les octets** pour des blocs de huit bits. La conversion s’effectue dans votre navigateur.

Par exemple, `Hi` devient `01001000 01101001`. Le premier octet vaut 72 en décimal, le code ASCII de `H`. Le second vaut 105, le code de `i`. Conservez les zéros initiaux pour que chaque octet ait huit bits.

## Combien de bits contient un caractère ?

Chaque caractère ASCII utilise un octet en UTF-8. D’autres caractères Unicode peuvent en nécessiter plus. Par exemple, `é` devient `11000011 10101001` et `😀` occupe quatre octets, soit 32 bits. Un symbole visible peut aussi contenir plusieurs points de code Unicode.

Une espace dans le texte est une donnée et devient `00100000`. Les espaces, tabulations et sauts de ligne du champ binaire sont des séparateurs ignorés lors du décodage. Modifier le texte normalise les sauts de ligne CRLF et CR en LF.

## Pourquoi une chaîne binaire ne se décode-t-elle pas ?

Vérifiez que le nombre de bits est un multiple de huit et que les octets forment un UTF-8 valide. Par exemple, `11111111` est un octet complet, mais ne peut pas apparaître dans du texte UTF-8. Le convertisseur traite jusqu’à 65 536 octets à la fois.

Pour convertir un nombre comme `72` en base deux, utilisez le [convertisseur de bases numériques](/fr/tools/number-base-converter/). Ici, le texte `72` comporte deux caractères et produit donc `00110111 00110010`. Pour une représentation textuelle plus compacte des octets, essayez [Base64](/fr/tools/base64-encoder-decoder/).
