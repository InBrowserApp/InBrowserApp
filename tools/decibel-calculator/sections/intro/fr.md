## Comment additionner des décibels

Deux ventilateurs indépendants produisant chacun 60 dB à votre bureau donnent ensemble environ **63,01 dB**. Dix ventilateurs identiques donnent 70 dB. Les décibels utilisent une échelle logarithmique : doubler l’énergie sonore ajoute donc environ 3 dB. Cela ne signifie pas que le son paraît deux fois plus fort.

Saisissez le niveau de chaque source seule au même point d’écoute. Ajoutez des lignes pour les autres sources. La calculatrice convertit chaque niveau en rapport linéaire, additionne les rapports puis les reconvertit en décibels.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Une source plus faible peut avoir peu d’effet. La combinaison de 70 dB et 60 dB donne environ 70,41 dB, soit seulement 0,41 dB au-dessus de la source la plus forte.

## Comment soustraire le bruit de fond

Mesurez le total avec l’équipement en marche, puis éteignez-le et mesurez le bruit de fond sans déplacer le sonomètre. Pour un total de 65 dB et un bruit de fond de 60 dB, l’écart est de 5 dB, mais l’équipement seul contribue environ **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Le total doit dépasser le bruit de fond. Un écart inférieur à 3 dB rend l’estimation sensible aux erreurs de mesure. Réessayez quand la pièce est plus calme.

## Quelles mesures puis-je combiner ?

Utilisez des sources indépendantes et simultanées avec une référence, une pondération fréquentielle et une durée de moyennage communes. Par exemple, gardez toutes les mesures en dB(A) et interprétez le résultat en dB(A). Évitez de mélanger les pondérations A et C.

Des signaux synchronisés en phase peuvent se renforcer ou s’annuler. Les mesures prises pendant des périodes successives nécessitent un moyennage temporel pour calculer l’exposition. Pour les mesures de salle, consultez le [calculateur de temps de réverbération](/fr/tools/reverberation-time-calculator/) et le [calculateur de modes de salle](/fr/tools/room-mode-calculator/).
