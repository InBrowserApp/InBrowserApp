## Zo maak je een CSS-versnellingscurve

Kies een voorinstelling of sleep de twee controlepunten. Je kunt hun coördinaten ook rechtstreeks invoeren. Kies **Afspelen** om je curve over dezelfde duur te vergelijken met lineaire beweging. Kopieer de waarde naar een CSS-transitie of gebruik deze als waarde van `animation-timing-function`.

Bijvoorbeeld: `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` laat een verandering van `transform` langzaam beginnen, versnellen en daarna vertragen. Deze curve is gelijk aan `ease-in-out`. Wijzig `300ms` om de duur aan te passen zonder de curve te veranderen.

## Zo lees je de grafiek

De horizontale as toont de verstreken tijd als deel van de duur. De verticale as toont de voortgang van de beginwaarde naar de eindwaarde. Een steiler deel betekent een snellere verandering. De grafiek beschrijft de timing, niet het pad dat een object op het scherm volgt.

De eindpunten blijven op `(0, 0)` en `(1, 1)`. De vier getallen in `cubic-bezier(x1, y1, x2, y2)` beschrijven de twee tussenliggende controlepunten. CSS vereist dat beide X-coördinaten tussen 0 en 1 liggen. Y mag buiten dat bereik liggen. Probeer `cubic-bezier(0.34, 1.56, 0.64, 1)` om een object voorbij zijn bestemming te zien gaan en terug te laten komen. Eigenschappen met een beperkt bereik, zoals dekking, kunnen dit effect verbergen.

## Welke voorinstelling gebruik ik?

Probeer `ease-out` voor een element dat snel verschijnt en langzaam tot stilstand komt. Gebruik `ease-in` voor een vertrek dat versnelt. Kies `linear` voor een constante snelheid. Houd bij animaties rekening met de instelling `prefers-reduced-motion` van de gebruiker. Gebruik voor een hovereffect op een kaart de [CSS-box-shadowgenerator](/nl/tools/css-box-shadow-generator/) om de twee schaduwtoestanden te ontwerpen.
