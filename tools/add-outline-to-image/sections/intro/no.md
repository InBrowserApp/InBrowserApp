## Slik legger du til et hvitt omriss på en PNG

Slipp inn en stillestående PNG eller WebP med gjennomsiktig bakgrunn. Et hvitt omriss vises rundt det utklipte motivet. Juster tykkelsen fra 1 til 64 piksler og velg en farge eller skriv inn en heksadesimal fargekode med seks tegn. Last ned resultatet som PNG. Sjakkbrettmønsteret viser gjennomsiktighet og blir ikke lagret.

Prøv hvitt på en logo for en mørk side, eller bruk et mørkt omriss for å skille et lyst produkt fra en lys bakgrunn. Forhåndsvisningen tilpasses skjermen. Det nedlastede bildet beholder pikslene i opprinnelig størrelse.

## Hvorfor blir lerretet større?

Verktøyet legger til plass tilsvarende omrissets tykkelse på alle sider, slik at også en form som berører kanten får plass. Et bilde på 600 × 400 px med et omriss på 12 px blir **624 × 424 px**. Eksisterende gjennomsiktige marger beholdes. Bruk [Beskjær gjennomsiktige kanter](../transparent-image-trimmer/) først for å fjerne overflødig plass.

## Hva skjer med hull og myke kanter?

Piksler med minst 50 % opasitet definerer formen. Et ensfarget lag strekker seg fra formen i alle retninger, med avrundede hjørner og en myk ytterkant. Originalbildet ligger oppå, så omrissfargen kan synes gjennom halvtransparente områder. Smale åpninger og hull kan lukkes når tykkelsen øker. Bruk en tynnere linje for å holde bokstaver og små detaljer adskilt.

En hvit bakgrunn er fortsatt en bakgrunn. For et bilde uten gjennomsiktighet kan du starte med [bakgrunnsfjerneren](../image-background-remover/). Bruk [Legg til bilderamme](../add-border-to-image/) for en rektangulær ramme rundt hele bildet.

Verktøyet fungerer i nettleseren med stillbilder på opptil 6 megapiksler og 6000 piksler per side. Resultatet er en rasterbasert PNG til digital bruk eller utskrift. Den inneholder ingen vektorbasert kuttebane.
