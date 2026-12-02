## Construire et tester un circuit logique numérique

Ce simulateur de portes logiques en ligne permet d’assembler un circuit combinatoire à partir d’interrupteurs d’entrée, de portes logiques et d’indicateurs de sortie. Il fonctionne dans votre navigateur et affiche le résultat dès que vous changez une entrée ou un fil.

1. Ouvrez un exemple ou choisissez **Circuit vide**. Utilisez le sélecteur de composants pour ajouter un interrupteur d’entrée, un indicateur de sortie ou une porte.
2. Sélectionnez une broche de sortie à droite d’un composant, puis une broche d’entrée à gauche d’un autre. Une sortie peut alimenter plusieurs entrées. Si la broche d’entrée est déjà reliée, le nouveau fil remplace l’ancien.
3. Faites basculer les interrupteurs d’entrée entre `0` et `1`. Les valeurs s’actualisent immédiatement sur le plan de travail. Pour retirer un fil, sélectionnez la broche d’entrée à laquelle il est relié, puis choisissez **Déconnecter**. Utilisez **Annuler la modification** pour retrouver une disposition ou une connexion antérieure.

## Essayer le demi-additionneur et l’additionneur complet

Un demi-additionneur additionne deux bits, `A` et `B`. Une porte XOR (OU exclusif) donne le bit de somme `S` et une porte ET donne le bit de retenue `C`. L’exemple démarre avec `A = 0` et `B = 1`, ce qui donne `S = 1` et `C = 0`. Passez les deux entrées à `1` pour obtenir le résultat binaire `10`. Le bit de somme devient `0` et le bit de retenue devient `1`.

L’additionneur complet prend une troisième entrée, le bit de retenue entrante `Cin`. Choisissez **Additionneur complet** pour voir comment deux portes XOR, deux portes ET et une porte OU combinent les trois entrées et produisent `S` et `Cout`. Passez les trois entrées à `1` pour obtenir un bit de somme et un bit de retenue sortante qui valent tous deux `1`.

## Comprendre les portes logiques et les signaux

- **ET (AND)** donne `1` si les deux entrées sont à l’état haut. **OU (OR)** donne `1` si au moins une des entrées est à l’état haut.
- **XOR** donne `1` si les deux entrées sont différentes. **XNOR** donne `1` si elles sont identiques.
- **NON (NOT)** inverse son unique entrée. **NAND** inverse le résultat d’une porte ET et **NOR** celui d’une porte OU.

Un tiret (`–`) indique que le signal est inconnu. Cherchez une broche d’entrée libre en amont. Certaines portes peuvent déterminer leur résultat à partir d’une seule entrée, comme la porte ET si l’une de ses entrées vaut `0`. Le simulateur évalue la logique combinatoire avec propagation immédiate. Les boucles de rétroaction sont bloquées, car elles peuvent dépendre de l’état précédent.
