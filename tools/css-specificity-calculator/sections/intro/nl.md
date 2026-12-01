## De specificiteit van CSS-selectors berekenen

Plak één selector of een lijst met komma’s en vergelijk de gewichten naast elkaar. Probeer `#app .link, nav a:hover`. Bij meerdere selectors wordt het hoogste gewicht gemarkeerd. Als meerdere selectors hetzelfde hoogste gewicht hebben, worden ze allemaal gemarkeerd.

## De drie getallen van specificiteit lezen

Het eerste getal telt ID-selectors. Het tweede telt klasseselectors, attribuutselectors en pseudoklassen. Het derde telt typeselectors en pseudo-elementen. Vergelijk de getallen van links naar rechts. Zo weegt `(1, 0, 0)` zwaarder dan `(0, 10, 0)`, omdat de eerste getallen al verschillen. De universele selector `*` en combinatoren voegen geen gewicht toe.

## Functionele pseudoklassen meetellen

`:where()` en alles tussen de haakjes voegen geen gewicht toe. `:is()`, `:not()` en `:has()` nemen de specificiteit van de zwaarste selector uit hun argumentenlijst over. Bij `:nth-child()` en `:nth-last-child()` telt de pseudoklasse zelf mee. Staat er een `of`-lijst in, dan telt ook de hoogste specificiteit uit die lijst mee. Vervang in een geneste selector zoals `& .link` het teken `&` door de bovenliggende lijst binnen `:is()`. Gebruik bijvoorbeeld `:is(#app, .panel) .link` voor een regel die onder `#app, .panel` is genest.

## De rol van specificiteit in de cascade begrijpen

Specificiteit vergelijkt selectors die hetzelfde element selecteren, wanneer hun declaraties dezelfde oorsprong, belangrijkheid en cascadelaag hebben. Bij een gelijk gewicht kunnen de afstand tot de scoperoot en de volgorde in de broncode de doorslag geven. Bekijk in de ontwikkelaarstools van je browser de volledige cascade voor een element, inclusief inline stijlen.
