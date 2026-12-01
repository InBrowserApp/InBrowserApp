## Choisir la précision nécessaire

Utilisez ce calculateur pour planifier un échantillon aléatoire simple afin d’estimer une proportion dans un sondage. Par exemple, vous pouvez estimer la part des clients qui répondent oui à une question. Avec un niveau de confiance de 95 %, environ 95 % des intervalles calculés par cette méthode contiendraient la proportion réelle de la population si on répétait le tirage. Une marge d’erreur de 5 % correspond à ±5 points de pourcentage.

Utilisez une proportion attendue de 50 % si vous n’avez pas d’estimation préalable. Pour une même marge d’erreur et un même niveau de confiance, une proportion de 50 % exige l’échantillon le plus grand. Si vous disposez d’une estimation préalable fiable, utilisez-la pour planifier votre sondage.

## Comment la taille d’échantillon est calculée

Pour une population grande ou de taille inconnue, utilisez `n₀ = z² × p × (1 − p) / e²`. Dans la formule, `z` est la valeur critique de la loi normale centrée réduite pour le niveau de confiance choisi, `p` la proportion attendue et `e` la marge d’erreur. Saisissez des pourcentages dans le calculateur. La formule utilise des nombres décimaux, donc 5 % devient 0,05. Pour des événements rares ou des échantillons prévus de petite taille, l’approximation normale peut donner un taux de couverture réel inférieur au niveau de confiance choisi.

Pour une population de taille connue `N`, la correction de population finie donne `n = N × n₀ / (N + n₀ − 1)`. Elle s’applique à un échantillonnage sans remise. Le calculateur arrondit l’estimation finale à l’entier supérieur pour obtenir un nombre entier de réponses complètes.

## Exemples de calcul

Avec un niveau de confiance de 95 %, une marge d’erreur de 5 points de pourcentage et une proportion attendue de 50 %, une grande population exige **385 réponses complètes**. Avec les mêmes paramètres et une population de 1 000 personnes, le nombre requis est de **278 réponses complètes**. Si vous pensez que certaines personnes ne répondront pas, prévoyez séparément le nombre d’invitations et celui de réponses complètes.
