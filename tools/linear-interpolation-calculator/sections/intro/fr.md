## Comment interpoler entre deux points

Saisissez deux paires de nombres ou collez deux colonnes de tableur sans en-têtes. Placez X en premier et Y en second. Saisissez la valeur X recherchée. La calculatrice trie les points par X et utilise les deux voisins qui encadrent la cible.

Par exemple, un capteur indique 24 à 10 secondes et 42 à 20 secondes. À 15 secondes, à mi-chemin entre les mesures, l’estimation est 33. Chaque intervalle peut avoir une pente différente.

## Formule d’interpolation linéaire

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

La fraction `(x − x₁) / (x₂ − x₁)` indique votre position dans l’intervalle. Multipliez-la par la variation de Y et ajoutez le Y initial. Chaque X doit être unique. Si X correspond à une ligne, la calculatrice renvoie directement son Y.

## Quand utiliser l’extrapolation

Hors du tableau, la calculatrice prolonge le premier ou le dernier segment. Considérez le résultat comme une estimation. Un capteur peut atteindre sa limite ou une tendance changer au-delà de la plage mesurée.

Pour le taux de variation entre deux points, utilisez le [calculateur de pente](/fr/tools/slope-calculator/). Pour ajuster une seule droite de tendance à des mesures bruitées, utilisez la [régression linéaire](/fr/tools/linear-regression-calculator/).
