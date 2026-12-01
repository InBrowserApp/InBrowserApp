## Choisir une loi de probabilité

Utilisez la **loi normale** pour une variable continue modélisée par une courbe en cloche. La moyenne `μ` donne le centre de la courbe et l’écart type `σ` détermine sa dispersion. La loi normale centrée réduite a pour paramètres `μ = 0` et `σ = 1`.

Utilisez la **loi binomiale** pour compter les succès sur `n` essais indépendants ayant la même probabilité de succès `p`. Utilisez la **loi de Poisson** pour compter des événements dans un intervalle de temps ou d’espace donné quand ils se produisent indépendamment et à un taux moyen constant. Son paramètre `λ` est le nombre moyen d’événements dans cet intervalle.

## Saisir l’événement et ses bornes

Choisissez **Au plus** pour obtenir `P(X ≤ x)`, **Au moins** pour obtenir `P(X ≥ x)` ou **Entre** pour obtenir `P(a ≤ X ≤ b)`. Utilisez des bornes entières pour les lois binomiale et de Poisson. Les bornes sont incluses, donc entre 2 et 4 couvre 2, 3 et 4. **Exactement** donne la probabilité d’un seul nombre de succès ou d’événements.

Avec la loi normale, les bornes peuvent être décimales. Pour cette loi continue, la probabilité d’une valeur exacte est nulle. Inclure une borne ne change donc pas la probabilité. Le résultat est affiché sous forme de probabilité entre 0 et 1 et de pourcentage.

## Exemples de calcul

- **Loi normale.** Avec `μ = 0` et `σ = 1`, la probabilité entre `−1` et `1` vaut environ `0,68268949`, soit `68,268949 %`.
- **Loi binomiale.** Avec `n = 10` et `p = 0,5`, la probabilité d’obtenir exactement `5` succès vaut `0,24609375`, soit `24,609375 %`.
- **Loi de Poisson.** Avec `λ = 3`, la probabilité d’observer au plus `2` événements vaut environ `0,42319008`, soit `42,319008 %`.
