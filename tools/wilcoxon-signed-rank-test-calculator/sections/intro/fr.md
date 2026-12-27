## Quand utiliser le test des rangs signés de Wilcoxon

Comparez deux mesures prises sur les mêmes personnes ou objets, par exemple des scores avant et après une formation. Collez deux colonnes sans en-têtes en gardant chaque paire sur une même ligne. Trier une seule colonne détruit l’appariement. Pour des groupes distincts, utilisez le [test U de Mann–Whitney](../mann-whitney-u-test-calculator/), aussi appelé test de la somme des rangs de Wilcoxon.

Le test utilise les signes et les tailles relatives des changements. Il suppose des paires indépendantes et une distribution symétrique des différences. Sous l’hypothèse nulle, cette distribution est centrée sur zéro. Pour estimer le **changement moyen** et son intervalle de confiance, envisagez le [test t apparié](../paired-t-test-calculator/).

## Comment lire les sommes des rangs

Dans l’exemple, soustraire le premier score du second donne 4, 2, −1, 5, 3, 1, 2 et 0. Retirez le zéro et classez les sept différences absolues par ordre croissant. Les deux changements de magnitude 1 partagent les rangs 1 et 2 et reçoivent chacun le rang 1,5.

Le changement négatif contribue 1,5 à W−. La somme des rangs des changements positifs est W+ = 26,5. La plus petite somme est W = 1,5 et la valeur p bilatérale exacte est 0,046875. Inverser les colonnes échange W+ et W− sans modifier W ni la valeur p.

## Pourquoi les valeurs p peuvent varier selon les calculateurs

Pour 50 différences non nulles au maximum, ce calculateur dénombre toutes les affectations de signes équiprobables sous l’hypothèse nulle, en conservant les rangs ex æquo. Dans l’exemple, 6 affectations sur 128 donnent une plus petite somme des rangs inférieure ou égale à 1,5. Avec très peu de paires, même des changements allant tous dans le même sens peuvent produire une grande valeur p.

Pour les échantillons plus grands, le calculateur utilise une approximation normale avec une variance ajustée pour les ex æquo et une correction de continuité de 0,5 vers la moyenne. D’autres logiciels peuvent conserver les zéros dans le classement ou omettre la correction. Une petite valeur p indique des éléments contre l’hypothèse nulle. Elle ne mesure ni la taille ni l’importance pratique du changement.
