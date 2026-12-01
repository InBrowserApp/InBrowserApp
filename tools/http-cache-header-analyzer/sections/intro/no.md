## Analyser HTTP-hoder for hurtigbufring

Kopier svarhodene for en forespørsel fra Nettverk-fanen i nettleserens utviklerverktøy. Du kan også bruke utdata fra `curl -I` for et endepunkt som behandler HEAD og GET likt. Lim inn ett hode per linje. HTTP-statuslinjen er valgfri. Hvis teksten inneholder flere HTTP-svar etter hverandre, bruker verktøyet det siste svaret. Teksten behandles i nettleseren din.

## Sammenlign gyldighetstiden for nettleser og CDN

Med `Cache-Control: public, max-age=300, s-maxage=3600` er svaret gyldig i nettleserens hurtigbuffer i fem minutter. I en delt hurtigbuffer, for eksempel et CDN eller en proxy, gjelder svaret i én time fordi `s-maxage` har forrang der. Når ingen av aldersdirektivene gjelder, bruker verktøyet forskjellen mellom `Expires` og `Date` hvis begge verdiene er tilgjengelige.

Gyldighetstiden regnes fra da opphavsserveren opprettet svaret. Noe av tiden kan allerede ha gått når svaret når deg. `Age` viser alderen en hurtigbuffer tidligere i kjeden oppga. Hodene beskriver reglene for hurtigbufring. Se i svarhodene eller loggene for CDN-et for å finne ut om svaret faktisk ble levert fra hurtigbufferen. Forespørselsmetoden, statuskoden, autorisasjon og CDN-innstillingene kan også påvirke lagringen.

## Forstå lagring og ny validering

`no-store` ber hurtigbuffere om å la være å lagre svaret. `private` tillater lagring i brukerens egen hurtigbuffer. `no-cache` krever en kontroll før gjenbruk. En hurtigbuffer kan bruke `ETag` eller `Last-Modified` i en betinget forespørsel for å gjøre kontrollen. Hvis innholdet er uendret, kan serveren svare med `304 Not Modified`. Hvis `private` eller `no-cache` oppgir feltnavn i anførselstegn, kan hurtigbuffere som støtter denne formen utelate de angitte feltene. Verktøyet beskriver svaret med alle feltene inkludert.

`Vary` angir hvilke forespørselshoder som skiller ulike varianter av et svar. Med `Vary: Accept-Encoding` skiller hurtigbufferen for eksempel mellom svar ut fra hvilke kodinger klienten godtar. `Vary: *` hindrer at et lagret svar matches med en senere forespørsel ved å sammenligne verdiene i hodene. Se [MDNs veiledning om HTTP-hurtigbufring](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) og [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
