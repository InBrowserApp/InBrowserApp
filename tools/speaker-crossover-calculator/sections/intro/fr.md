## Comment calculer un filtre passif pour une enceinte à deux voies ?

Saisissez la fréquence de coupure en hertz et l’impédance de chaque haut-parleur en ohms. Si vous disposez des courbes d’impédance, utilisez comme approximation le module de l’impédance près de la fréquence de coupure. L’impédance nominale ne donne qu’un ordre de grandeur. La résistance en courant continu mesurée au multimètre peut être très différente.

Les deux voies se raccordent à la même sortie de l’amplificateur. Les deux cercles à gauche de chaque schéma sont les bornes d’entrée. Le rectangle à droite représente le haut-parleur sous la forme d’une résistance. Une bobine (L) en série avec le woofer atténue les aigus. Un condensateur (C) en série avec le tweeter atténue les graves. Les filtres du second ordre ajoutent un composant en parallèle sur chaque haut-parleur.

## Quel filtre choisir ?

Un filtre du premier ordre présente une pente de 6 dB par octave. Les deux filtres du second ordre ont une pente de 12 dB par octave. Ces pentes s’observent dans la bande atténuée, loin de la coupure. À la fréquence de coupure, chaque voie du filtre du premier ordre ou du Butterworth du second ordre est atténuée d’environ 3 dB. Pour le Linkwitz–Riley du second ordre, l’atténuation est d’environ 6 dB par voie.

Par exemple, à 2 500 Hz avec un woofer de 8 Ω et un tweeter de 6 Ω, un filtre Butterworth du second ordre utilise **0,7203 mH en série et 5,627 µF en parallèle** pour le woofer. Pour le tweeter, il utilise **7,503 µF en série et 0,5402 mH en parallèle**.

## Formules et limites pratiques

Pour une pulsation `ω = 2πf` et une résistance `R` par voie, le premier ordre utilise `L = R/ω` pour le woofer et `C = 1/(ωR)` pour le tweeter. Au second ordre, utilisez `L = R/(ωQ)` et `C = Q/(ωR)` sur chaque voie. Prenez `Q = 1/√2` pour Butterworth et `Q = 0.5` pour Linkwitz–Riley. Les résultats sont en henrys et en farads.

À la fréquence de coupure, les deux sorties idéales du second ordre sont déphasées de 180°. Avec un Linkwitz–Riley du second ordre et des haut-parleurs alignés, on inverse souvent la polarité de l’un des deux. La polarité à retenir dépend de la réponse et de la position des haut-parleurs. Vérifiez la fréquence de coupure minimale et la pente recommandées pour le tweeter, les caractéristiques nominales des composants et la charge de l’amplificateur. Mesurez la réponse de l’enceinte terminée, car l’impédance, la sensibilité et la résistance de la bobine influent sur le résultat.

Utilisez le [calculateur de réactance](../reactance-calculator/) pour vérifier un composant à une fréquence donnée et le [calculateur SPL pour enceinte](../speaker-spl-calculator/) pour estimer le niveau sonore au point d’écoute.
