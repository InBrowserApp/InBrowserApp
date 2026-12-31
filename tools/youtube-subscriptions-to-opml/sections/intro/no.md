## Slik overfører du YouTube-abonnementene dine til en RSS-leser

Velg «YouTube og YouTube Music» i Google Takeout. Velg abonnementer i listen over data som skal være med. Opprett eksporten, last ned arkivet og pakk det ut. Åpne `subscriptions.csv` her. Fil- og mappenavn kan variere med språket på kontoen din.

Bruk den opprinnelige CSV-filen med kolonnene for kanal-ID, kanaladresse og kanalnavn i denne rekkefølgen. Verktøyet leser den utpakkede filen lokalt. Det logger ikke inn på kontoen din, laster ikke opp listen og henter ikke kanalsidene.

## Velg kanaler og last ned OPML

Alle gyldige kanaler er valgt fra start. Søk etter navn eller kanal-ID og fjern avmerkingen for kanalene du vil utelate. Vil du bare eksportere noen få kanaler, tømmer du søkefeltet, fjerner avmerkingen for alle treff og velger kanalene du vil ha. Valgene dine beholdes når du endrer søket.

Last ned OPML-filen og bruk importfunksjonen i RSS-leseren din. Nyhetsstrømmene ligger samlet i mappen «YouTube». I [OPML-redigereren](../opml-editor/) kan du gi dem nye navn eller endre inndelingen. Hvis leseren tar imot enkeltadresser, kan du kopiere adressene til de valgte strømmene, én per linje.

## Hva skjer med duplikater og manglende kanaler?

Hver unike kanal-ID gir én adresse til en nyhetsstrøm på formen `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Verktøyet beholder den første forekomsten av hver ID, bruker ID-en som navn hvis kanalnavnet mangler, og hopper over rader uten gyldig ID. Det sjekker ikke om kanalen fortsatt er tilgjengelig.

En OPML-fil inneholder en liste over abonnementer, men ingen videoer. Den endrer ikke YouTube-kontoen din. Bruk [YouTube-seerlogg til CSV](../youtube-watch-history-to-csv/) hvis du vil jobbe med oversikten over videoer du har sett.
