## Slik får du Spotify-lyttehistorikken din

Åpne personverninnstillingene i Spotify-kontoen din og be om å laste ned dataene dine. Kontodata inneholder nyere strømmehistorikk. Velg utvidet strømmehistorikk for eldre år. Når nedlastingen er klar, åpner du ZIP-filen her eller velger JSON-filene med musikk samlet. Vanlige filnavn er `StreamingHistory_music_0.json` og `Streaming_History_Audio_2023-2024_0.json`.

Bruk én eksport om gangen. Nedlastinger med overlappende perioder kan telle samme avspilling to ganger. Filene kan inneholde IP-adresser og enhetsinformasjon. Dette verktøyet leser dem i nettleseren uten å koble seg til kontoen din.

## Utforsk lyttingen år for år

Velg et år for å se månedlige summer og opptil ti artister og ti låter rangert etter lyttetid. Velg alle år for å sammenligne årssummer. Kopier et sammendrag av den valgte perioden for å lagre det utenfor nettleseren.

Tiden kommer fra `msPlayed` eller `ms_played`. Å spille en låt i 90 sekunder og senere i 30 sekunder gir to avspillinger og to minutter. Låter grupperes etter artist og tittel, så innspillinger med samme artistangivelse og tittel deler én oppføring.

## Hvorfor summene kan avvike fra Spotify Wrapped

Hver avspilling med positiv varighet teller, også en låt du hoppet over etter noen sekunder. Hele varigheten tilordnes måneden da avspillingen sluttet i UTC. En låt som slutter rett etter midnatt 1. januar UTC, teller for det nye året. Wrapped kan bruke en annen periode og andre telleregler.

Rapporten utelater podkastepisoder, lydbøker og oppføringer uten gyldig dato, positiv varighet, artist eller tittel. For et regneark med én rad per oppføring kan du åpne en historikkfil i [JSON til CSV-konvertereren](../json-to-csv-converter/). Bruk [M3U til CSV-konvertereren](../m3u-to-csv-converter/) for å se på en lagret spilleliste.
