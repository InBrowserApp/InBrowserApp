## Comment convertir 4–20 mA en valeur de procédé ?

Saisissez les valeurs configurées à 4 mA et 20 mA sur un transmetteur linéaire. Choisissez la grandeur connue et saisissez sa mesure. Les deux autres valeurs se mettent à jour immédiatement. L’unité facultative étiquette la mesure et les cinq points d’étalonnage. Changer l’étiquette ne convertit pas les unités.

Pour un transmetteur de température réglé à −50 °C pour 4 mA et 150 °C pour 20 mA, une mesure de 12 mA est au milieu de l’échelle. La température vaut 50 °C. Ici, 4 mA représente le début de la plage même si la température y est négative.

## Comment trouver le courant attendu ?

L’étendue de courant est de 16 mA. Avec `A` et `B` comme valeurs à 4 et 20 mA, la fraction d’échelle est `f = (I − 4) / 16` pour un courant en mA. La valeur de procédé est `A + f × (B − A)`. Pour partir d’une mesure `x`, utilisez `f = (x − A) / (B − A)` et `I = 4 + 16 × f`.

Dans l’exemple, 100 °C représente 75 % de l’échelle et donne donc 16 mA. Les plages descendantes fonctionnent aussi. Avec 10 bar à 4 mA et 0 bar à 20 mA, 8 mA donnent 7,5 bar.

## Vérifier un transmetteur ou une entrée automate

Copiez le tableau pour comparer les valeurs attendues à 4, 8, 12, 16 et 20 mA avec l’afficheur ou l’automate. Si vous mesurez la tension aux bornes d’une résistance connue, utilisez d’abord la [loi d’Ohm](/fr/tools/ohms-law-calculator/). Par exemple, 3 V sur 250 Ω donnent 12 mA.

Les valeurs hors plage sont extrapolées. Un appareil peut limiter sa sortie ou signaler un défaut. Consultez sa documentation avant de les interpréter. Le calcul suppose un signal linéaire. Pour une pression différentielle nécessitant encore une extraction de racine carrée, le pourcentage de pression n’est pas celui du débit. Pour d’autres plages linéaires, utilisez l’[interpolation linéaire](/fr/tools/linear-interpolation-calculator/).
