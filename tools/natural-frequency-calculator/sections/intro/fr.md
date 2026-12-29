## Qu’est-ce qui détermine la fréquence propre d’un ressort ?

Écartez légèrement une masse de sa position d’équilibre puis relâchez-la. Le ressort la ramène, mais son inertie lui fait dépasser l’équilibre. La fréquence propre **f** compte les oscillations complètes par seconde, en hertz. La période **T** est la durée d’une oscillation complète, par exemple du point le plus haut au point le plus bas et retour.

Pour une masse **m** en kilogrammes et une constante de raideur **k** en N/m, la pulsation est `ω = √(k/m)` en rad/s. On obtient ensuite `f = ω/(2π)` et `T = 1/f`. Un ressort quatre fois plus raide double la fréquence à masse égale. Quadrupler la masse double en revanche la période.

## Exemple avec une masse de 2 kg

Un ressort de raideur 200 N/m (0,2 N/mm) donne `ω = √(200/2) = 10 rad/s`, soit environ **1,59155 Hz** ou **0,628319 s par oscillation**. Pour vérifier avec un [chronomètre](../stopwatch/), mesurez dix oscillations complètes, du premier maximum au onzième, et divisez le temps par dix.

Pour choisir un ressort à une fréquence donnée, sélectionnez la constante de raideur et saisissez la masse et la fréquence. Pour 2 kg à 2 Hz, `k = m(2πf)²` donne environ **316 N/m**. Si vous connaissez plutôt la période, utilisez `ω = 2π/T`. Pour une masse inconnue, utilisez `m = k/ω²`.

## Quand ce modèle s’applique-t-il ?

Il suppose une masse mobile et un ressort linéaire de masse et d’amortissement négligeables. La gravité déplace la position d’équilibre d’un ressort vertical, mais ne modifie pas cette fréquence idéale. Un ressort lourd, les frottements ou plusieurs pièces mobiles peuvent modifier le mouvement mesuré. Cette estimation seule ne permet pas de déterminer une charge sûre.

Si vous connaissez la force et l’allongement, trouvez la raideur avec le [calculateur de la loi de Hooke](../hookes-law-calculator/). Pour une masse suspendue à un fil, utilisez le [calculateur de pendule simple](../simple-pendulum-calculator/).
