## Slik eksporterer du Spotify-lyttehistorikk til Excel

Be om dataene dine i personverninnstillingene for Spotify-kontoen din. Kontodataene inneholder nylig strømmehistorikk. For eldre avspillinger kan du be om utvidet strømmehistorikk. Åpne den nedlastede ZIP-filen her, eller velg JSON-filene med historikk samlet. Se etter navn som `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` og `Streaming_History_Audio_2023-2024_0.json`.

Last ned CSV-filen og åpne den i Excel eller Google Sheets. Hvis alt vises i én kolonne, importer den som UTF-8 med komma som skilletegn. Hver avspilling får en egen rad, også gjentakelser og avspillinger på null millisekunder. Bruk én eksport om gangen for å unngå dobbelttelling av overlappende nedlastinger.

## Hva betyr en rad?

Tidsstempelet viser når avspillingen sluttet i UTC. Standardeksporten angir tiden på minuttet. Varigheten viser hvor lenge du faktisk lyttet, uavhengig av lengden på låten. For eksempel er `90000` millisekunder 90 sekunder. For å sammenligne artister velger du bare `track` i kolonnen `type` for å utelate podkaster. Grupper etter `artist_or_show` i en pivottabell, summer `ms_played` og del på `3600000` for å få timer.

## Tomme felt og personvern

Cellen blir stående tom hvis opplysningen mangler eller har ugyldig format. Oppføringer uten gyldig sluttid eller et ikke-negativt heltall millisekunder hoppes over. CSV-filen utelater felter for konto, IP-adresse, enhet og plassering. Den viser likevel lyttevaner, så se gjennom den før du deler den. En apostrof beskytter tekst som et regneark kan tolke som en formel.

For rangeringer og månedlige summer, bruk [Spotify lyttestatistikk](../spotify-listening-stats/). For å lagre en Excel-arbeidsbok, bruk [CSV / TSV til XLSX-konverterer](../csv-to-xlsx-converter/).
