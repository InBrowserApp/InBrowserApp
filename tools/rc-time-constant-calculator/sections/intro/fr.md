## Combien de temps un condensateur met-il à se charger ?

Saisissez résistance et capacité, puis choisissez charge ou décharge. Réglez le temps écoulé pour vérifier la tension du condensateur à cet instant. Saisissez une tension cible pour trouver le délai avant de franchir ce seuil. Ces deux lectures sont indépendantes.

La constante de temps RC est `τ = R × C`. Utilisez ohms et farads pour obtenir des secondes. Avec **10 kΩ et 100 µF**, elle vaut **1 s**. Doubler l’un des composants double le temps nécessaire pour atteindre la même fraction de variation de tension.

- **Charge** depuis zéro vers une alimentation constante : `V(t) = Vs × (1 − exp(−t/τ))`. Avec 5 V, le condensateur atteint environ 3,161 V après 1 s et franchit 3,3 V après environ 1,079 s.
- **Décharge** à travers la résistance : `V(t) = V₀ × exp(−t/τ)`. En partant de 5 V, il reste environ 1,839 V après 1 s. Dans les deux sens, atteindre la moitié prend environ 0,693 s dans cet exemple.

## Pourquoi utiliser cinq constantes de temps ?

Après une constante de temps, environ 63,2 % de la variation de tension est accomplie. Après cinq, environ 99,33 %. La courbe idéale approche asymptotiquement sa tension finale : choisissez donc une cible strictement entre zéro et la tension complète.

Pour un retard RC, utilisez le seuil de commutation d’entrée de la fiche technique. Le modèle suppose résistance et capacité constantes sans fuite ni charge supplémentaire. Les tolérances et la charge peuvent modifier le délai. Pour la coupure et la phase d’un filtre, consultez le [diagramme de Bode RC et RLC](../rc-rlc-bode-plot/).
