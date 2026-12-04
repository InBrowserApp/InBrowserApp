## Eksporter en Chrome NetLog

Åpne `chrome://net-export` i Chrome, velg **Start Logging to Disk**, og gjenskap nettverksproblemet. Stopp loggingen for å fullføre JSON-filen. Åpne filen her, eller prøv eksemplet med en DNS-feil, en avvist tilkobling og en HTTP-feil. Visningen leser eksporten i nettleseren din.

## Finn DNS-, tilkoblings- og forespørselsfeil

Chrome knytter relaterte hendelser til samme kilde. Filtrer **Kilder** etter **Forespørsler**, **DNS** eller **Tilkoblinger**, og søk etter en nettadresse, vert eller et feilnavn. Slå på **Bare feil** for å finne kilder med Chrome-nettverksfeil eller HTTP-svar med status 4xx eller 5xx. Chrome-feilnavn hentes fra eksporten når de er tilgjengelige.

## Følg hendelsene bak en kilde

Åpne en kilde for å lese hendelsene i rekkefølgen de ble registrert. Tidene vises i millisekunder fra begynnelsen av loggen. Utvid **Parametere** for å undersøke de registrerte feltene, eller følg en relatert kilde når Chrome har registrert en kobling. Visningen godtar fullstendige NetLog-eksporter i JSON-format på opptil 100 MiB. Chromes standard loggmodus er tilstrekkelig for de fleste DNS- og tilkoblingskontroller.
