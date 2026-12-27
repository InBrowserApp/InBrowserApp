## Accorder un circuit LC

Choisissez la grandeur à calculer et saisissez les deux valeurs connues. Par exemple, une bobine de 10 µH et un condensateur de 100 pF résonnent à environ **5,033 MHz**. Pour accorder cette bobine à **5 MHz**, sélectionnez la capacité et saisissez 5 MHz et 10 µH. La valeur idéale est d’environ **101,32 pF**. Utilisez le [calculateur de combinaison de condensateurs](../series-parallel-capacitor-calculator/) pour essayer les valeurs dont vous disposez.

## Comment fonctionne la résonance LC ?

L’énergie passe du champ magnétique de la bobine au champ électrique du condensateur. À la résonance, les deux [modules de réactance](../reactance-calculator/) sont égaux. L’impédance d’un circuit LC série idéal est nulle à la résonance, tandis que celle d’un circuit LC parallèle idéal est infinie.

- Fréquence de résonance en hertz — `f = 1 / (2π√(LC))`
- Inductance en henrys — `L = 1 / ((2πf)²C)`
- Capacité en farads — `C = 1 / ((2πf)²L)`

Doubler la valeur d’un seul composant divise la fréquence par √2. Doubler les deux la divise par deux.

## Dans quelle mesure les tolérances modifient-elles la fréquence ?

Choisissez la tolérance symétrique de chaque composant ou fixez-la à 0 % pour conserver cette valeur. Pour 10 µH ±5 % et 100 pF ±10 %, la fréquence minimale est d’environ **4,683 MHz** lorsque les deux valeurs sont maximales. La fréquence maximale est d’environ **5,443 MHz** lorsqu’elles sont minimales.

Ces limites correspondent au pire cas du modèle idéal. Lors du calcul d’un composant, la plage utilise sa valeur calculée non arrondie. La capacité parasite, les pertes de la bobine et la charge peuvent modifier la réponse mesurée. Pour étudier la résistance et la bande passante, utilisez le [diagramme de Bode RLC](../rc-rlc-bode-plot/).
