## Hvordan leser jeg et Bland–Altman-plott?

Mål samme størrelse med to metoder i samme måleenhet. Lim inn ett målepar per linje med verdien fra metode A først. Parene må være uavhengige av hverandre. Den vannrette aksen viser gjennomsnittet for hvert par og den loddrette aksen differansen med fortegn. En positiv verdi for `A − B` betyr at A gir en høyere måleverdi.

Det første paret i eksemplet er 21 og 20. Punktet har gjennomsnitt 20,5 og differanse 1. Bytter du til `B − A`, blir differansen −1 mens gjennomsnittet er uendret. CSV-filen beholder linjenumrene fra inndataene slik at du kan finne igjen målingene bak hvert punkt.

## Hvordan beregnes 95 % samsvarsgrenser?

Bias er gjennomsnittet av differansene. Beregn standardavviket (SD) til differansene i utvalget med `n − 1` i nevneren når du beregner variansen. For å finne nedre grense trekker du 1,96 ganger standardavviket fra gjennomsnittet av differansene. For øvre grense legger du til samme verdi.

For de ti måleparene i eksemplet er gjennomsnittlig differanse 1 og standardavviket 2. Grensene er −2,92 og 4,92. Det siste paret har en differanse på 6, over øvre grense. Sjekk de opprinnelige måleverdiene og hvordan målingene ble utført før du eventuelt utelater et par.

## Kan de to målemetodene brukes om hverandre?

Selv måleverdier med høy korrelasjon kan ha en fast differanse. Bestem hvor store avvik du kan godta for ditt formål før du ser på plottet. Sammenlign begge grensene med denne toleransen. En liten gjennomsnittlig differanse kan skjule store forskjeller i enkeltpar.

Hvis differansene er tilnærmet normalfordelte og gjennomsnitt og spredning er stabile i hele måleområdet, anslår samsvarsgrensene hvor omtrent 95 % av enkeltdifferansene vil ligge. Et konfidensintervall for bias beskriver usikkerheten i det estimerte gjennomsnittet. Små utvalg kan gi upresise estimater. Undersøk trender og vifteformet spredning av punktene nærmere. Ved gjentatte målinger på samme objekt må analysen ta hensyn til at målingene er avhengige av hverandre.
