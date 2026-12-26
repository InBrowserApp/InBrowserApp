## Comment obtenir 250 Ω avec des résistances normalisées ?

Supposons qu’un circuit nécessite 250 Ω et que vous disposiez d’un assortiment E24. Saisissez `250`, sélectionnez Ω puis E24. La résistance unique la plus proche est **240 Ω**, soit 4 % sous la cible. Deux composants normalisés permettent d’obtenir 250 Ω dans les deux montages.

- **En série** — Reliez 120 Ω et 130 Ω bout à bout. Leurs résistances s’additionnent pour donner 250 Ω.
- **En parallèle** — Reliez 300 Ω et 1,5 kΩ aux mêmes deux points. Multipliez les résistances et divisez par leur somme : `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Le calculateur trouve le plus petit écart absolu pour chaque montage. Vous pouvez utiliser deux composants identiques. En cas d’égalité, il privilégie la paire dont les valeurs sont les plus proches. Pour vérifier les courants et les chutes de tension, utilisez le [laboratoire de circuits en courant continu](/fr/tools/dc-circuit-lab/).

## Quelle série de résistances choisir ?

Choisissez la série correspondant à vos composants. E6, E12, E24 et E96 comprennent respectivement 6, 12, 24 et 96 valeurs préférentielles par décennie. Par exemple, E12 comprend 4,7 Ω, 47 Ω et 470 Ω. La recherche utilise les valeurs nominales normalisées de 1 Ω à 10 MΩ. Pour identifier un composant, consultez son [code couleur](/fr/tools/resistor-color-code-calculator/) ou son [marquage CMS](/fr/tools/smd-resistor-code-calculator/).

## Que signifie l’erreur en pourcentage ?

Soustrayez la cible de la résistance équivalente, divisez par la cible puis multipliez par 100. Une erreur négative indique un résultat trop faible ; une erreur positive, un résultat trop élevé.

Une erreur de 0 % est exacte pour les valeurs nominales indiquées. La résistance réelle varie selon la tolérance de fabrication et la température. Vérifiez la tolérance requise et la puissance dissipée dans chaque résistance avant de choisir les composants.
