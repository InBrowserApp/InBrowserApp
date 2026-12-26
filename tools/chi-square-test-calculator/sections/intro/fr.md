## Comment vérifier si deux variables sont associées

Utilisez une ligne par groupe et une colonne par réponse possible. Saisissez les effectifs d’observations indépendantes. Chaque personne ou élément ne doit figurer que dans une seule cellule. Omettez les pourcentages, les en-têtes et les totaux. Vous pouvez coller directement des cellules depuis un tableur.

Supposons que deux magasins interrogent chacun 60 clients différents sur leur mode de livraison préféré. Les colonnes représentent dans l’ordre le retrait, la livraison standard et la livraison express.

```text
30  20  10
10  20  30
```

## Comment calculer les effectifs attendus et le χ²

Si le magasin et la préférence sont indépendants, chaque effectif attendu est égal au total de sa ligne multiplié par le total de sa colonne, puis divisé par la taille de l’échantillon. Ici, chaque cellule a un effectif attendu de 60 × 40 ÷ 120 = **20**. Le tableau des effectifs attendus suit le même ordre que votre saisie.

Pour chaque cellule, divisez le carré de la différence entre effectif observé et effectif attendu par l’effectif attendu. La première cellule contribue pour (30 − 20)² ÷ 20 = 5. La somme des six contributions donne **χ² = 20**. Les degrés de liberté sont (lignes − 1) × (colonnes − 1), soit **2**.

## Que signifie la valeur p ?

Sous l’hypothèse d’indépendance, la probabilité approchée d’obtenir une statistique au moins aussi élevée est de **0,0000454**. Cela indique une association, mais ne démontre pas de lien de causalité. Le V de Cramér décrit la force de l’association sur une échelle de 0 à 1. Dans cet exemple, il vaut environ **0,408**.

Le calculateur utilise le test de Pearson sans correction de continuité de Yates. Les résultats pour un tableau 2 × 2 peuvent donc différer de ceux des logiciels qui l’appliquent. De faibles effectifs attendus rendent l’approximation moins fiable. Pour un tableau 2 × 2 peu rempli, envisagez le test exact de Fisher. Pour comparer les moyennes de deux groupes plutôt que des effectifs, utilisez le [test t pour deux échantillons](../two-sample-t-test-calculator/).
