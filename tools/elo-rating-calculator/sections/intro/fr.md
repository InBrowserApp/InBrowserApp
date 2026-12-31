## Combien de points Elo pouvez-vous gagner ou perdre ?

Saisissez les classements avant la partie et choisissez un coefficient K pour chaque joueur. Lisez la ligne correspondant à une victoire de A, à une nulle ou à une victoire de B. Chaque case indique le nouveau classement et la variation en points. Permutez les joueurs pour voir la même rencontre du point de vue adverse.

Par exemple, si A a 1 600 points et B en a 1 400, le score attendu de A est d’environ **75,97 %**. Avec un coefficient K de 20 pour les deux joueurs, A gagne **4,81** points en cas de victoire, perd **5,19** points en cas de nulle ou **15,19** points en cas de défaite. Si les coefficients K sont identiques, la variation de B est de même ampleur et de signe opposé.

## Score attendu et formule du classement Elo

Pour deux classements A et B, le score attendu de A est `E = 1 / (1 + 10^((B − A) / 400))`. Celui de l’autre joueur est `1 − E`. À classement égal, chaque joueur a un score attendu d’un demi-point. Si la nulle est possible, ce score inclut la moitié de sa probabilité. Il ne suffit donc pas pour connaître la probabilité de victoire.

Une victoire vaut 1 point, une nulle 0,5 et une défaite 0. La variation du classement est `K × (score − E)`, où score désigne le résultat de la partie en points. Ajoutez cette variation au classement initial. Plus K est élevé, plus le classement varie pour un même résultat. Si les coefficients K diffèrent, les gains et les pertes de points peuvent être différents.

## Quel coefficient K utiliser ?

Utilisez la valeur fixée par votre club ou la compétition. L’exemple utilise 20. Le calculateur applique l’échelle de 400 points sans plafonner l’écart de classement. Les valeurs affichées sont arrondies à deux décimales après le calcul. Une variation très faible peut être arrondie à zéro.

Les classements officiels aux échecs peuvent utiliser des tables de scores, des plafonds et des mises à jour par période de classement. Certaines plateformes en ligne utilisent Glicko ou d’autres systèmes. Pour une rencontre de club, vous pouvez aussi préparer un [calendrier de tournoi](../tournament-bracket-scheduler/) et utiliser la [pendule d’échecs](../online-chess-clock/).
