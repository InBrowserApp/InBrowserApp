## Slik sammenligner du to .env-filer

Velg lokale filer eller lim inn innholdet i hvert panel. Bruk `.env.example` som A og filen du vil sjekke som B. **Bare i A** viser variabler som mangler i B. **Bare i B** viser ekstra nøkler du kanskje vil dokumentere. Bytt filene for å snu sammenligningen.

Hvis A for eksempel inneholder `PORT=3000` og `LOG_LEVEL=info`, mens B inneholder `PORT=8080` og `DEBUG=false`, viser rapporten `LOG_LEVEL` bare i A, `DEBUG` bare i B og `PORT` under ulike verdier. En tom tilordning som `TOKEN=` regnes som en definert variabel.

## Hva regnes som en forskjell?

Navn skiller mellom store og små bokstaver. Rekkefølge, kommentarer og tilsvarende anførselstegn påvirker ikke resultatet. Parseren godtar valgfritt `export`-prefiks og verdier i anførselstegn over flere linjer. Bruk bokstaver (A–Z, a–z), sifre (0–9) og understrek i navn som begynner med bokstav eller understrek. Sett en verdi med bokstavelig `#` i anførselstegn. Hvis et navn vises to ganger, brukes siste tilordning. Rett ugyldige linjer i redigeringsprogrammet og last filen på nytt.

Sammenligningen bruker strenger, så `001` er forskjellig fra `1`. Referanser som `${HOST}` forblir bokstavelige. Ingen skallkommandoer kjøres. Kontroller din egen innlasters regler for utvidelse og escaping. [.env-konverteren](/no/tools/env-converter/) bruker samme parser for JSON og YAML.

## Del en konfigurasjonsrapport

Verktøyet leser begge inndata i nettleseren. Verdier er skjult og utelates fra den kopierte rapporten. Variabelnavn kan avsløre interne tjenester, så kontroller rapporten før deling. Tøm inndata når du er ferdig. Bruk [tekstsammenligning](/no/tools/text-diff/) for linjevis gjennomgang av ikke-sensitive filer når kommentarer og formatering er viktige.
