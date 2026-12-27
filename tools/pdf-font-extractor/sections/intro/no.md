## Hent skrifter fra en PDF

Velg en PDF for å finne innebygde skriftprogrammer i sideressurser og nestede skjemaer. Last ned én fil eller lagre flere sammen som en ZIP-fil. Verktøyet leser PDF-filen lokalt uten å installere eller vise skriftene. Hent eller gjenbruk bare en skrift når lisensen og tillatelsene dine åpner for det.

To sider kan for eksempel vise til samme innebygde skrift. Du får én fil for den delte strømmen. Separate strømmer med samme skriftnavn får ulike nummererte filnavn, slik at de ikke overskriver hverandre i ZIP-filen.

## Hva betyr et delsettsprefiks?

Et navn som `ABCDEF+ExampleSans` tyder på et delsett. Ved eksporten kan bare glyfene som trengs for å vise dokumentet, ha blitt lagret. Uthenting gjenoppretter ikke manglende bokstaver eller den opprinnelige tegntilordningen. Selv en fil uten prefiks kan være ufullstendig.

- **TrueType og OpenType** bruker `.ttf` eller `.otf`. En PDF kan utelate tabeller som skrivebordsprogrammer trenger. Undersøk en betrodd fil med [skriftfilviseren](../font-file-viewer/).
- **CFF og Type 1** lagres som rå `.cff`- og `.type1`-data for spesialverktøy. De konverteres ikke til OpenType eller pakkes om som PFB-filer.

## Hvorfor mangler noen skrifter?

En PDF kan vise til skrifter på leserens enhet, tegne bokstaver som baner eller inneholde en skanning. Type 3-skrifter definerer glyfer med PDF-tegnekommandoer og har ingen separat skriftfil. Kontroller sidehenvisninger og innebygging med [PDF-skriftkontrollen](../pdf-font-checker/). Bruk [PDF-tekstuttrekkeren](../pdf-text-extractor/) hvis du vil kopiere ord.

Verktøyet støtter ukomprimerte og Flate-komprimerte skriftstrømmer. Det hopper over koderinger som ikke støttes og åpner ikke krypterte PDF-filer. Grensene er 32 MiB per PDF, 2 000 sider, 200 forskjellige skriftstrømmer og totalt 64 MiB dekodede skriftdata.
