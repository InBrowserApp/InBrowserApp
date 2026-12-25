## Comment lire la table ASCII ?

Pour trouver le même caractère, recherchez `A`, `65` en décimal, `0x41` en hexadécimal, `0o101` en octal ou `0b01000001` en binaire. Pour une lettre seule, la recherche distingue les majuscules des minuscules. Le `a` minuscule a pour code 97. Le chiffre `7` a pour code 55, tandis que le code 7 correspond au signal sonore (BEL).

Le codage ASCII utilise sept bits. Dans la colonne binaire, un zéro en tête complète chaque valeur pour afficher un octet entier. Pour convertir des chaînes de plusieurs caractères, utilisez le [convertisseur de texte en binaire](/fr/tools/text-to-binary-converter/).

## Tabulations, espaces et fins de ligne

Les codes de 0 à 31 et le code 127 (DEL) correspondent à des caractères non imprimables. Les caractères imprimables vont de l’espace (32) au tilde `~` (126). Une tabulation horizontale (HT) est un seul caractère de code 9, même si elle apparaît à l’écran comme une suite d’espaces.

Sous Unix, un saut de ligne LF (10) marque la fin de chaque ligne. Sous Windows, les fichiers texte utilisent souvent un retour chariot CR (13) suivi d’un saut de ligne LF (10). Dans les lignes copiées, ces caractères et l’espace sont représentés par leurs abréviations pour que les codes restent visibles.

## Que représentent les codes supérieurs à 127 ?

Il n’existe pas de table ASCII étendue unique. En Windows-1252, l’octet 0x80 représente le symbole de l’euro. En UTF-8, ce même symbole occupe trois octets, `E2 82 AC`. UTF-8 conserve les 128 valeurs ASCII d’origine.
