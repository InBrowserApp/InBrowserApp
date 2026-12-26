## Quelle est la probabilité d’obtenir 7 avec deux dés ?

Choisissez le nombre de dés, le nombre de faces par dé et une somme cible. La notation `2d6` désigne deux dés à six faces. Chaque dé est équilibré, les lancers sont indépendants et les faces sont numérotées de 1 au nombre de faces.

Deux dés à six faces ont **36 résultats ordonnés équiprobables**. Six donnent une somme de 7 : (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) et (6, 1). Cela fait **6 sur 36**, soit environ **16,67 %**. Une somme de 12 ne correspond qu’à un résultat : (6, 6).

## Exactement, au moins ou au plus ?

- **Exactement 7** compte uniquement les lancers dont la somme est 7.
- **Au moins 7** comprend les sommes de 7 à 12. C’est utile si un jeu exige un résultat minimal pour réussir.
- **Au plus 7** comprend les sommes de 2 à 7. Utilisez cette option pour un lancer qui doit rester égal ou inférieur à une limite.

Les deux intervalles comprennent 7 et comptent chacun 21 résultats favorables sur 36. Additionner les deux probabilités revient à compter 7 deux fois.

## Comment la distribution est calculée

Le calculateur commence avec une façon d’obtenir chaque face. Pour chaque dé supplémentaire, il combine chaque somme précédente avec chaque face possible et additionne les nombres correspondant aux mêmes sommes. Les barres comparent la fréquence de chaque somme à celle de la somme la plus fréquente. Les nombres de résultats sont exacts et les pourcentages affichés sont arrondis.

Par exemple, avec `4d6`, il existe 10 façons d’obtenir 22 parmi 1 296 résultats possibles, soit environ 0,77 %. Pour un lancer aléatoire, essayez le [lanceur de dés](/fr/tools/dice-roller/). Pour compter les apparitions d’une face particulière sur plusieurs lancers, utilisez le modèle binomial du [calculateur de distribution de probabilité](/fr/tools/probability-distribution-calculator/).
