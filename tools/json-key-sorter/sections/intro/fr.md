## Trier les clés JSON avant de comparer des fichiers

Collez du JSON ou ouvrez un fichier UTF-8. Les clés sont triées par ordre croissant par défaut. Choisissez l’ordre décroissant pour inverser la comparaison dans chaque objet. Copiez le résultat formaté ou téléchargez un fichier JSON. Le traitement reste dans votre navigateur.

Par exemple, `{"z":2,"a":[{"y":1,"b":0},3]}` devient `{"a":[{"b":0,"y":1},3],"z":2}` avec une indentation. L’objet dans le tableau est également trié. Le nombre `3` reste en deuxième position, car l’ordre d’un tableau peut avoir un sens.

Appliquez le même ordre aux deux versions d’un fichier de configuration avant d’utiliser [Text Diff](../text-diff/). Les valeurs modifiées seront plus faciles à repérer. Pour modifier uniquement les espaces, utilisez [JSON Formatter](../json-formatter/).

## Comment les noms de propriétés sont-ils comparés ?

L’outil compare les noms décodés par unités de code UTF-16, en respectant la casse. Par ordre croissant, `"10"` précède `"2"` et `"Z"` précède `"a"`. L’ordre reste identique quelle que soit la langue de l’interface. Les chaînes conservent leurs séquences d’échappement et les nombres comme `9007199254740993`, `-0` et `1.20e+3` conservent leur écriture d’origine.

## Pourquoi l’entrée a-t-elle été refusée ?

Des noms en double peuvent conduire un lecteur JSON à ignorer une valeur. Dans un même objet, `"a"` et `"\u0061"` désignent la même clé. Corrigez les doublons avant le tri. Chaque objet d’un tableau peut toutefois avoir sa propre clé `"a"`.

Utilisez du JSON strict avec des guillemets doubles. En présence de commentaires, de virgules finales ou de guillemets manquants, examinez les modifications proposées par [JSON Repair](../json-repair/). Les limites sont de 1 Mio en entrée, 50 000 valeurs conteneurs compris, 64 niveaux d’imbrication et 2 Mio de sortie formatée. L’indentation peut beaucoup agrandir les fichiers très imbriqués.
