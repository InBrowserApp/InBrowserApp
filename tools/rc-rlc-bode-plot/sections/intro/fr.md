## Tracer la réponse en fréquence d’un filtre RC ou RLC

Choisissez un filtre passe-bas, passe-haut ou passe-bande, puis saisissez les valeurs des composants dans les unités de votre choix, par exemple kΩ, nF ou mH. Les deux diagrammes de Bode partagent un axe de fréquence logarithmique. Le gain en décibels indique comment le filtre modifie l’amplitude d’un signal sinusoïdal. La phase en degrés indique le décalage entre la sortie et l’entrée. Déplacez le repère de fréquence ou saisissez directement une fréquence pour obtenir une lecture précise. Les diagrammes se concentrent sur la zone située autour de la coupure ou de la résonance.

Le schéma indique aux bornes de quel composant la tension de sortie est mesurée. Pour un circuit RC, la sortie est prise aux bornes du condensateur en passe-bas ou aux bornes de la résistance en passe-haut. Pour un circuit RLC série, la sortie est prise aux bornes du condensateur en passe-bas, de la résistance en passe-bande ou de la bobine en passe-haut.

## Fréquence de coupure, résonance et bande passante

Pour un filtre RC, la fréquence de coupure est 1/(2πRC). À la coupure, l’amplitude vaut 1/√2 de la tension en bande passante, soit environ −3,01 dB. Par exemple, une résistance de 1 kΩ et un condensateur de 100 nF donnent une fréquence de coupure proche de 1,59 kHz. À la coupure, la phase vaut −45° pour le filtre passe-bas et +45° pour le filtre passe-haut.

Dans un circuit RLC série, les réactances inductive et capacitive se compensent à 1/(2π√(LC)). Le facteur de qualité Q vaut √(L/C)/R. Plus Q est grand, plus la bande passante du filtre passe-bande est étroite. Sa largeur à −3 dB vaut R/(2πL). Pour les filtres RLC passe-bas et passe-haut, la fréquence affichée est celle de la résonance série. Le gain à cette fréquence dépend de Q. Le maximum de gain et la coupure peuvent se situer à une autre fréquence.

## Quel modèle les diagrammes utilisent-ils ?

Le calcul utilise des composants idéaux, une source d’impédance nulle et une sortie sans charge. La résistance de la source, la présence d’une charge et les pertes des composants réels peuvent modifier la réponse, surtout près de la résonance. Utilisez les courbes pour comparer des valeurs et prévoir les tendances avant d’ajouter ces éléments au modèle du circuit ou d’effectuer des mesures sur un prototype.
