## Quelle puissance un ROS de 2:1 réfléchit-il ?

Choisissez ROS et saisissez 2. Environ 11,11 % de la puissance incidente est réfléchie. Pour 100 W arrivant au port de l’antenne, environ 11,11 W repartent et 88,89 W sont acceptés. La perte de désadaptation est d’environ 0,512 dB. Une partie de la puissance acceptée peut devenir de la chaleur, cette mesure seule ne donne donc pas la puissance rayonnée.

## La perte de retour et S11 ont des signes opposés

Un analyseur de réseau affichant S11 en module logarithmique indique −20 dB là où une fiche technique peut préciser 20 dB de perte de retour. Choisissez la mesure disponible et conservez son signe. Les deux donnent un module du coefficient de réflexion de 0,1, un ROS d’environ 1,22:1 et seulement 1 % de puissance réfléchie. Une perte de retour plus élevée signifie moins de réflexion.

## Convertir les mesures RF

Pour un port passif d’impédance de référence réelle, soit `r = |Γ|` l’amplitude de tension réfléchie divisée par l’amplitude incidente. La fraction de puissance réfléchie vaut `r²`. Le rapport d’ondes stationnaires en tension vaut `(1 + r) / (1 − r)`. La perte de retour vaut `−20 log₁₀(r)` dB et la perte de désadaptation `−10 log₁₀(1 − r²)` dB.

Une adaptation parfaite donne un ROS de 1:1 et une perte de retour infinie. En réflexion totale, le ROS est infini et la perte de retour nulle. Utilisez 0 % ou 100 % de puissance réfléchie pour vérifier ces limites. Comparez les mesures à la même fréquence et au même plan de référence. Une ligne avec pertes peut masquer une mauvaise adaptation de l’antenne. Lors du [réglage d’un dipôle](/fr/tools/dipole-antenna-length-calculator/), un ROS faible ne prouve pas à lui seul la résonance et ne révèle pas le signe de la [réactance](/fr/tools/reactance-calculator/).
