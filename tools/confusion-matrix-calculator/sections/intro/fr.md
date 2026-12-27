## Lire une matrice de confusion

La classe positive est celle à détecter, ici le spam. Les messages ordinaires sont négatifs. Les lignes indiquent la réalité, les colonnes les prédictions. Saisissez les **effectifs** pour un seul seuil, avec 0 pour tout résultat absent.

Sur 200 messages, le filtre a laissé passer 90 courriels ordinaires (TN) et détecté 80 spams (TP). Il a bloqué à tort 10 courriels ordinaires (FP) et manqué 20 spams (FN).

Si les prédictions sont en lignes, transposez le tableau. Avec la classe négative en premier, on lit `TN, FP` en haut et `FN, TP` en bas. Vérifiez l’ordre des classes dans scikit-learn avant la copie.

## Précision, rappel et score F1

- La **précision** mesure la part de spams parmi les messages signalés. `TP / (TP + FP)` donne 80 sur 90, soit **88,89 %**.
- Le **rappel** (sensibilité) mesure la part des spams détectés. `TP / (TP + FN)` donne 80 sur 100, soit **80 %**.
- Le **score F1** est la moyenne harmonique de la précision et du rappel quand ils sont positifs. Le calcul `2 × TP / (2 × TP + FP + FN)` donne **84,21 %**.

Privilégiez la précision pour éviter de bloquer un message important, le rappel pour manquer moins de spams. Comparez les seuils avec une matrice par seuil.

## Quand l’exactitude induit en erreur

L’exactitude mesure la part de classements corrects `(TP + TN) / total`. Avec 1 % de spams, un filtre qui laisse tout passer atteint 99 % d’exactitude sans détecter un seul spam.

La spécificité vaut `TN / (TN + FP)` et le taux de faux positifs `FP / (TN + FP)`. L’exactitude équilibrée fait la moyenne de la spécificité et du rappel, à poids égal pour les deux classes. Le [calculateur du théorème de Bayes](../bayes-theorem-calculator/) illustre l’effet du taux de base sur la précision.

Un tiret indique un dénominateur nul. Sans prédiction positive, la précision est indéfinie. Si des positifs réels existent, le rappel et le score F1 valent alors zéro. L’exactitude équilibrée exige au moins un cas réel de chaque classe.
