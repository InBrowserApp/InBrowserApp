## Utform en knapp til siden din

Velg en startstil og endre knappeteksten og fargene. Fargevelgeren og heksfeltene med seks tegn styrer de samme fargene. Juster innvendig avstand for å gi plass innenfor kanten. For eksempel gir 12 px loddrett og 24 px vannrett avstand teksten dobbelt så mye plass på sidene som over og under.

Flytt pekeren over forhåndsvisningen eller bytt til peker over-tilstanden på en berøringsskjerm. Trykk Tab for å fokusere knappen og se fokusringen. Forhåndsvisningen har ingen handling knyttet til seg.

## Kontroller begge bakgrunnsfargene

De to forholdstallene sammenligner teksten med standardbakgrunnen og bakgrunnen når pekeren er over. Hvert resultat bruker WCAG AA-kravet for normal tekst på minst 4,5 til 1, også når skriftstørrelsen økes. Hvitt på #2563eb består, men hvitt på #93c5fd gjør det ikke.

Kontrollene gjelder bare etiketten. Kontroller også knappekanten og fokusringen mot bakgrunnen på din egen side. Bruk [fargekontrastkontrollen](/no/tools/color-contrast-checker/) for å sammenligne andre fargepar.

## Bruk HTML og CSS

Lim inn HTML der du vil ha knappen, og legg CSS i stilarket ditt. Bruk samme klassenavn begge steder. Knappen arver sidens skriftfamilie, så linjeskift kan endres.

HTML-koden bruker `type="button"` for å unngå innsending av skjema. Koble knappen til din egen handling, eller bruk `type="submit"` for å sende inn et skjema. For navigasjon bruker du en lenke med `href` og samme klasse. Behold `:focus-visible`-regelen slik at tastaturbrukere kan se hvor de er.
