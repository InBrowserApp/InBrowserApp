## Combiner deux colonnes ligne par ligne

Collez une liste dans chaque colonne, dans le même ordre. La première ligne de chaque liste est associée à l’autre, puis la deuxième, et ainsi de suite. Vous pouvez ainsi associer des noms à des adresses e-mail, réunir des prénoms et des noms ou ajouter des étiquettes à des codes produit sans formule de tableur.

Par exemple, collez ces codes produit et étiquettes dans deux colonnes. Choisissez **Personnalisé** et saisissez `-` avec un espace de chaque côté du tiret.

| Première colonne | Deuxième colonne | Texte combiné |
| ---------------- | ---------------- | ------------- |
| A01              | Blue             | A01 - Blue    |
| A02              |                  | A02 -         |
| A03              | Red              | A03 - Red     |

La ligne vide permet de garder `Red` associé à `A03`. Le deuxième résultat se termine lui aussi par le séparateur, espace final compris.

## Que se passe-t-il si les listes sont de longueurs différentes ?

La liste la plus longue détermine le nombre de lignes produites. Les entrées manquantes sont vides et le séparateur reste sur chaque ligne. Un seul saut de ligne à la fin d’une colonne termine la dernière ligne. Chaque saut supplémentaire ajoute une ligne vide. Les espaces et les doublons sont conservés.

Choisissez **Tabulation** pour coller dans deux colonnes de tableur, **Espace** pour des noms ou **Aucun** pour joindre directement des fragments de code. Utilisez **Inverser les colonnes** pour changer l’ordre. Copiez le résultat ou téléchargez un fichier texte UTF-8. Les valeurs sont du texte brut : vérifiez les données non fiables avant de les coller dans un tableur qui interprète les formules.

## Lorsque l’ordre des lignes diffère

Si les listes sont triées différemment, [joignez les fichiers CSV sur une colonne commune](../join-csv-files/), comme un identifiant produit. Pour associer chaque entrée à toutes les options possibles, utilisez le [générateur de combinaisons de listes](../list-combination-generator/). Pour ajouter des documents entiers les uns après les autres, [fusionnez les fichiers texte](../merge-text-files/).
