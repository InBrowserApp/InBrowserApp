## Comment calculer le PGCD et le PPCM de plusieurs nombres ?

Saisissez au moins deux entiers ou collez une colonne copiée depuis un tableur. Les espaces, les virgules et les retours à la ligne séparent les valeurs. Pour écrire mille deux cents, saisissez donc `1200`. Les deux résultats se mettent à jour au fil de la saisie. Ouvrez **Étapes du calcul** pour voir comment chaque nombre intervient dans les deux calculs.

Essayez avec `12, 18, 24`. Le plus grand commun diviseur (PGCD) est **6** et le plus petit commun multiple (PPCM) est **72**.

## Quand utiliser le PGCD ou le PPCM ?

**Former des lots identiques.** Avec 12 crayons, 18 autocollants et 24 cartes, vous pouvez remplir au maximum 6 sachets identiques sans qu’il reste un seul objet. Chaque sachet contient 2 crayons, 3 autocollants et 4 cartes. Le PGCD est le plus grand nombre qui divise les trois quantités sans laisser de reste.

**Trouver le prochain départ commun.** Trois bus partent en même temps. Ils repartent ensuite toutes les 12, 18 et 24 minutes respectivement. Il faut attendre 72 minutes pour que les trois bus repartent ensemble. Le PPCM de plusieurs entiers strictement positifs est le plus petit multiple strictement positif qu’ils ont en commun. Il donne aussi le plus petit dénominateur commun de fractions comme `1/12`, `1/18` et `1/24`. La [Calculatrice de fractions](/fr/tools/fraction-calculator/) additionne deux fractions à la fois. Additionnez les deux premières, puis ajoutez la troisième au résultat. Vous pouvez aussi simplifier la somme.

## Comment se déroule le calcul ?

L’algorithme d’Euclide utilise les restes de divisions successives pour trouver le PGCD. Avec 18 et 12, on obtient `18 = 1 × 12 + 6`, puis `12 = 2 × 6 + 0`. Le dernier reste non nul est 6. Pour obtenir le PPCM, divisez l’un des nombres par 6 et multipliez le quotient par l’autre. On obtient `12 ÷ 6 × 18 = 36`.

À chaque nouveau nombre, poursuivez les deux calculs séparément. Le PGCD de 6 et 24 reste égal à 6. Pour calculer le PPCM de **36** et **24**, utilisez leur propre PGCD, qui vaut 12. On obtient alors `36 ÷ 12 × 24 = 72`.

## Que se passe-t-il avec les nombres négatifs et zéro ?

Le calcul se fait sur les valeurs absolues. Pour `-12, 18`, le PGCD vaut donc 6 et le PPCM vaut 36. Si l’un des nombres est nul, le PPCM vaut zéro. Le PGCD de 0 et 18 est 18. Si tous les nombres sont nuls, les deux résultats valent 0 par convention. Le calcul sur les entiers préserve tous les chiffres, même lorsque vous copiez de très grands résultats.
