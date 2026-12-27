## Répéter un mot ou un bloc de texte

Saisissez le texte une fois, définissez le nombre total de copies et choisissez ce qui les sépare. Le résultat se met à jour pendant la saisie. Avec `Go`, 3 copies et un espace, vous obtenez `Go Go Go`. Avec 1 copie, vous obtenez le texte d’origine. Le traitement reste dans votre navigateur.

## Quel séparateur choisir ?

- **Nouvelle ligne** place chaque copie sur une ligne distincte. Répétez une étiquette pour remplir une colonne de tableur ou utilisez [Ajouter des numéros de ligne](../add-line-numbers/) pour numéroter les lignes.
- **Tabulation** place les copies d’un mot sur une même ligne de tableur.
- **Aucun** joint directement les copies. Répétez `─` pour créer une ligne de séparation ou un emoji pour tester le retour à la ligne d’une étiquette.
- **Personnalisé** utilise exactement les caractères saisis. Avec `A`, 3 copies et `|` comme séparateur, le résultat est `A|A|A`.

Les espaces et les sauts de ligne du texte saisi sont conservés. Un bloc de deux lignes est répété en entier. Aucun séparateur n’est ajouté après la dernière copie ; une ligne vide finale dans le texte saisi peut donc créer un espace supplémentaire entre les blocs.

## Quelle quantité de texte puis-je générer ?

Choisissez jusqu’à 100 000 copies dans la limite de **1 MiB** de sortie UTF-8, séparateurs compris. Par exemple, `😀` utilise quatre octets et un espace en utilise un. L’aperçu des longs résultats est raccourci. Copiez le texte ou téléchargez le fichier TXT pour obtenir toutes les copies. Pour une suite de nombres différents, essayez le [générateur de liste de nombres](../number-list-generator/).
