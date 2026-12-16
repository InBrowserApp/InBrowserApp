## Quand l’ordre compte-t-il ?

Saisissez le nombre d’éléments distincts **n** et le nombre à sélectionner **r**. Les deux résultats se mettent à jour pendant la saisie. Pour choisir lequel utiliser, demandez-vous si échanger deux éléments sélectionnés change le résultat.

- **Combinaisons (nCr).** Choisissez 3 personnes parmi 10 pour une équipe. Les mêmes trois personnes forment une seule équipe quel que soit leur ordre. Il existe **120** équipes possibles.
- **Arrangements (nPr).** Attribuez l’or, l’argent et le bronze à 3 de ces 10 personnes. Échanger l’or et l’argent change le résultat. Il existe **720** podiums possibles.

Sans répétition, il y a 10 choix pour la première place, 9 pour la deuxième et 8 pour la troisième, soit `10 × 9 × 8 = 720`. Chaque équipe apparaît dans `3! = 6` ordres : diviser par 6 donne donc 120. En général, `nPr = n! / (n − r)!` et `nCr = nPr / r!`. Le point d’exclamation indique une factorielle, avec `0! = 1`.

## Que faire si un élément peut être choisi plusieurs fois ?

Activez **Autoriser la répétition** pour réutiliser les éléments. Un code à trois chiffres utilisant les chiffres de 0 à 9 a `10³ = 1000` possibilités, dont 000. Pour les choix ordonnés, la formule est `n^r`. Pour les choix non ordonnés, comme trois boules parmi dix parfums de glace, utilisez `C(n + r − 1, r)`. Cela donne `C(12, 3) = 220` combinaisons de parfums.

Sélectionner zéro élément donne une possibilité : la sélection vide. Tous les résultats sont des entiers exacts. Copiez l’un des nombres pour conserver tous ses chiffres. Pour calculer la probabilité d’un nombre donné de succès lors d’essais indépendants, utilisez l’option binomiale du [calculateur de lois de probabilité](/fr/tools/probability-distribution-calculator/).
