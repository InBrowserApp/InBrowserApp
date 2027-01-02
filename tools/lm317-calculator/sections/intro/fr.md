## Quelles résistances fixent la tension de sortie du LM317 ?

Le LM317 maintient environ 1,25 V entre OUT et ADJ. Branchez R1 entre OUT et ADJ, et R2 entre ADJ et la masse. Le courant dans R1 vaut `1.25 / R1` ampères. La broche de réglage ajoute un faible courant dans R2. Plus R2 est élevée, plus la tension supplémentaire due à ce courant est importante.

- Pour vérifier une paire de résistances, utilisez `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)`.
- Pour choisir R2 en fonction de la tension cible, utilisez `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)`.

Dans les formules, utilisez les ohms et les ampères. Le calculateur accepte les microampères. Ainsi, 50 µA correspondent à 0,00005 A. Pour une cible de 1,25 V, R2 vaut zéro et ADJ se relie directement à la masse.

## Peut-on obtenir une tension proche de 5 V ?

Avec R1 de 240 Ω et un courant de réglage typique de 50 µA, il faut environ **713,15 Ω** pour obtenir 5 V. La valeur E24 la plus proche est de 680 Ω, ce qui donne **4,82567 V**. À écart égal, le calculateur retient la résistance la plus faible. Pour affiner le résultat, essayez le [calculateur de combinaisons de résistances](../resistor-combination-calculator/), puis vérifiez ici la paire obtenue.

Avec R2 de 720 Ω, la formule simplifiée donne 5 V si vous saisissez 0 µA. Avec 50 µA, les mêmes résistances donnent **5,036 V**. Ces valeurs sont nominales. La tension de référence, le courant de réglage et les tolérances des résistances influent sur la tension mesurée.

## Pourquoi la tension mesurée peut-elle différer ?

La [fiche technique du LM317 de TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) indique que le courant de charge minimal peut atteindre 10 mA pour une différence de 40 V entre l’entrée et la sortie. Avec R1 de 240 Ω, le courant dans R1 n’est que de 5,21 mA environ. Sans charge supplémentaire suffisante, la tension de sortie peut dépasser l’estimation.

La régulation peut exiger une tension d’entrée supérieure de 3 V à la tension de sortie. Vérifiez les limites du composant pour l’écart de tension entre entrée et sortie, le courant de charge et la puissance. La puissance dissipée sous forme de chaleur est approximativement égale à la chute de tension multipliée par le courant de charge. Utilisez le [calculateur de dissipateur thermique](../heat-sink-calculator/) pour estimer la température de jonction.
