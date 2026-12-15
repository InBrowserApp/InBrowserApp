## Slik lager du en CSS-easingkurve

Velg et forhåndsvalg eller dra de to kontrollpunktene. Du kan også skrive inn koordinatene direkte. Velg **Spill av** for å sammenligne kurven med lineær bevegelse over samme varighet. Kopier verdien inn i en CSS-overgang eller bruk den som verdi for `animation-timing-function`.

For eksempel får `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` en endring i `transform` til å starte langsomt, øke farten og så bremse. Denne kurven tilsvarer `ease-in-out`. Endre `300ms` for å justere varigheten uten å endre kurven.

## Slik leser du grafen

Den vannrette aksen viser forløpt tid som en andel av varigheten. Den loddrette aksen viser fremdriften fra startverdi til sluttverdi. En brattere del betyr raskere endring. Grafen beskriver tidsforløpet, ikke banen et objekt følger på skjermen.

Endepunktene ligger fast på `(0, 0)` og `(1, 1)`. De fire tallene i `cubic-bezier(x1, y1, x2, y2)` beskriver de to mellomliggende kontrollpunktene. CSS krever at begge X-koordinatene er mellom 0 og 1. Y kan være utenfor dette området. Prøv `cubic-bezier(0.34, 1.56, 0.64, 1)` for å se et objekt passere målet og falle tilbake. Egenskaper med begrenset område, som dekkevne, kan skjule effekten.

## Hvilket forhåndsvalg bør jeg bruke?

Prøv `ease-out` for et element som kommer raskt inn og bremser til stopp. Bruk `ease-in` for en utgang som akselererer. Velg `linear` for konstant hastighet. Ta hensyn til brukerens `prefers-reduced-motion`-innstilling når du animerer et grensesnitt. For en sveveeffekt på et kort kan du bruke [CSS-skyggeverktøyet](/no/tools/css-box-shadow-generator/) til å utforme de to skyggetilstandene.
