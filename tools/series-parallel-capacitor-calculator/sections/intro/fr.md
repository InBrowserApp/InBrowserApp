## Comment calculer la capacité équivalente

Saisissez la valeur inscrite sur chaque condensateur et choisissez son unité. Ajoutez une ligne pour chaque composant supplémentaire. Les deux résultats sont actualisés ensemble pour comparer les deux montages avec les mêmes composants. Si un condensateur céramique porte le marquage `104`, le [calculateur de codes de condensateurs](../capacitor-code-calculator/) le décode en 100 nF.

Par exemple, 100 nF et 0,1 µF sont égaux car 1 µF vaut 1000 nF. Ces deux condensateurs donnent **50 nF** en série ou **200 nF** en parallèle. Cela aide à choisir les composants d’un [circuit de temporisation RC](../rc-time-constant-calculator/).

## Quelle formule utiliser ?

Utilisez la même unité pour toutes les valeurs lors du calcul manuel.

- **En série**, les condensateurs forment un seul chemin sans branchement entre eux. Additionnez les inverses et prenez l’inverse de la somme. Pour deux condensateurs, `C = C1 × C2 / (C1 + C2)`. Le résultat est inférieur à la plus petite capacité.
- **En parallèle**, chaque condensateur est connecté aux deux mêmes nœuds. Les capacités s’additionnent directement, donc `C = C1 + C2 + …`. Le résultat est supérieur à la plus grande capacité.

Dans un circuit mixte, remplacez un groupe entièrement en série ou en parallèle par sa capacité équivalente. Répétez ensuite l’opération pour les autres groupes.

## Puis-je additionner les tensions nominales ?

Ce calculateur utilise des capacités idéales. Il ne détermine pas une tension de fonctionnement sûre. En parallèle, chaque composant reçoit toute la tension appliquée. En série, la tension peut se répartir inégalement en raison des différences de capacité et de courant de fuite. Consultez les fiches techniques avant de construire un circuit.
