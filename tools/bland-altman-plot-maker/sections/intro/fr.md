## Comment lire un graphique de Bland–Altman ?

Mesurez la même grandeur avec deux méthodes dans la même unité. Collez une paire par ligne, en commençant par la méthode A. Les paires doivent être indépendantes entre elles. L’axe horizontal indique la moyenne de chaque paire et l’axe vertical la différence signée. Une valeur positive de `A − B` indique que la méthode A donne la mesure la plus élevée.

La première paire de l’exemple contient 21 et 20. Le point a pour abscisse la moyenne de 20,5 et pour ordonnée la différence de 1. En passant à `B − A`, la différence devient −1 et la moyenne reste inchangée. Le CSV conserve les numéros de ligne d’origine pour retrouver les mesures de chaque point.

## Comment calculer les limites d’accord à 95 % ?

Le biais est la moyenne des différences. Calculez leur écart-type empirique en utilisant `n − 1` au dénominateur de la variance. Pour obtenir la limite inférieure, retranchez au biais 1,96 fois cet écart-type. Pour la limite supérieure, ajoutez-lui cette même quantité.

Pour les dix paires de l’exemple, le biais vaut 1 et l’écart-type vaut 2. Les limites sont de −2,92 et 4,92. La dernière paire présente une différence de 6, au-dessus de la limite supérieure. Vérifiez les mesures initiales et les conditions de mesure avant de décider d’exclure une paire.

## Les deux méthodes sont-elles interchangeables ?

Des mesures très corrélées peuvent présenter un décalage constant. Avant d’examiner le graphique, fixez les écarts acceptables pour votre usage. Comparez les deux limites à cette plage de tolérance. Un biais faible peut masquer de grands écarts entre les mesures individuelles.

Si les différences suivent approximativement une loi normale et que leur moyenne et leur dispersion restent stables sur toute la plage de mesure, les limites estiment la plage où devraient se situer environ 95 % des différences individuelles. L’intervalle de confiance du biais renseigne pour sa part sur la précision du biais estimé. Les petits échantillons peuvent donner des estimations imprécises. Une tendance ou un nuage de points en éventail mérite un examen approfondi. En cas de mesures répétées sur un même sujet, l’analyse doit tenir compte de leur dépendance.
