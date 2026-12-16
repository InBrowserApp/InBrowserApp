## Slik lager du en CSS-transformasjon

Dra en glidebryter eller bruk piltastene for små endringer. Velg et dreiepunkt i nipunktsrutenettet og kopier deklarasjonene inn i en CSS-regel. Forhåndsvisningen zoomer ut ved behov slik at opprinnelig og transformert boks er synlige. Denne zoomen er uavhengig av skaleringen i CSS-en.

Disse deklarasjonene flytter for eksempel et kort 24 piksler til høyre og roterer det 15 grader rundt øvre venstre hjørne.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Hvorfor betyr rekkefølgen noe?

Generatoren skriver funksjoner i fast rekkefølge og utelater dem som ikke har effekt. For å følge et punkt på elementet begynner du fra høyre med `scale()`, `skewY()`, `skewX()`, `rotate()` og deretter `translate()`. Når forskyvningen kommer sist i denne beregningen, følger vannrett og loddrett bevegelse sidens akser. Å bytte om rotasjon og forskyvning kan endre sluttposisjonen.

## Hvordan fungerer transformasjonens origo?

Standard `transform-origin` er `50% 50%` for en HTML-boks. Den første prosentverdien måles fra venstre kant og den andre fra toppen. Velg et hjørne for å rotere elementet som et hengslet panel. Å endre origo har ingen synlig effekt på forskyvning alene.

En transformasjon endrer hvordan elementet tegnes. Omkringliggende elementer bruker fortsatt den opprinnelige plassen i oppsettet. For en myk overgang mellom to tilstander, prøv [CSS cubic Bézier-generatoren](/no/tools/css-cubic-bezier-generator/).
