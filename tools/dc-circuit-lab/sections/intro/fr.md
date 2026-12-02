## Calculer le courant, la chute de tension et la puissance d’un circuit en courant continu

Choisissez **En série**, **En parallèle** ou **Série-parallèle**, puis réglez la tension de la source et les valeurs de `R1`, `R2` et `R3`. Sélectionnez l’unité de chaque résistance parmi `Ω`, `kΩ` et `MΩ`. Le schéma et les mesures s’actualisent à chaque modification. Les valeurs restent les mêmes quand vous changez de montage pour vous permettre de comparer les résultats avec les mêmes composants.

Les résultats indiquent la résistance équivalente vue par la source, le courant total et la puissance totale dissipée par les résistances. Le tableau détaille la chute de tension, le courant et la puissance pour chaque résistance. Le circuit est constitué d’une source idéale de tension continue et de résistances de valeur fixe.

## Essayer un circuit série-parallèle

L’exemple initial place `R1 = 100 Ω` en série avec `R2 = 200 Ω` et `R3 = 300 Ω`, montées en parallèle. Les deux résistances en parallèle ont une résistance équivalente de `120 Ω`, ce qui donne une résistance totale de `220 Ω`. Avec une source de `9 V`, le courant total est d’environ `40.91 mA`. La chute de tension aux bornes de `R1` vaut environ `4.09 V`, et il reste `4.91 V` aux bornes de chacune des branches parallèles. Passez au montage **En série** avec les mêmes composants. La résistance totale monte à `600 Ω` et le courant descend à `15 mA`.

## Quel effet le montage a-t-il sur les résultats ?

- **En série**, les résistances s’additionnent et le même courant traverse chacune d’elles. Plus la résistance est grande, plus la chute de tension est importante.
- **En parallèle**, la tension aux bornes de toutes les résistances est la même. La somme des courants de branche donne le courant total. La résistance équivalente est l’inverse de la somme des inverses des résistances.
- En **série-parallèle**, calculez la résistance équivalente des deux résistances en parallèle, puis ajoutez la valeur de la résistance en série.

Utilisez la loi d’Ohm, `V = I × R`, pour vérifier la tension et le courant de chaque composant. La puissance se calcule avec `P = V × I`. Une tension de source négative inverse le signe du courant et de la chute de tension par rapport aux repères du schéma. La puissance dissipée dans les résistances reste positive.
