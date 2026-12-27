## Gjør en spilleliste om til et regneark

Åpne en UTF-8 M3U- eller M3U8-fil for å se de første ti oppføringene. Last ned CSV-filen for å sortere spor etter varighet, sjekke doble stier eller sammenligne kanalgrupper i Excel eller LibreOffice. Hver linje med innhold som ikke begynner med `#` gir en plassering. Rekkefølge og gjentakelser beholdes.

Hvis `#EXTINF:183,Evening walk` for eksempel følges av `Music/walk.flac`, inneholder raden tittelen Evening walk, den relative stien og varighet på 183 sekunder. En ren sti uten metadata gir tom tittel og varighet. Bruk [M3U-stikonvertereren](/no/tools/m3u-path-converter/) for å oppdatere mapper etter flytting.

## Hvilke IPTV-felt er med?

CSV-filen har sju kolonner. `title`, `location`, `group` og `duration_seconds` følges av `tvg-id`, `tvg-name` og `tvg-logo`. Titler kan inneholde komma. En negativ varighet som `-1` betyr ukjent lengde og lar varigheten stå tom. Logo-URL-er eksporteres som tekst.

Konvertereren leser `group-title` på en oppføring og støtter `#EXTGRP` for en rekke kanaler. En tom gruppedirektiv eller en eksplisitt gruppetittel avslutter forrige gruppe. Spillerinnstillinger og andre kommentarer utelates. Et HLS-manifest med `#EXT-X-`-direktiver beskriver en strøm og kan ikke konverteres her. En kanal i en vanlig liste kan likevel peke til en HLS-URL.

## Åpne CSV-filen i Excel

Importer CSV-filen som UTF-8 med komma som skilletegn. Sett ID- og plasseringskolonner til tekst for å beholde innledende nuller og unngå automatisk konvertering. Formellignende celler beskyttes med en apostrof. Kontroller private stier og tilgangstokener før deling. Filene blir i nettleseren og medieadresser kontaktes ikke.

Bruk [CSV-redigereren](/no/tools/csv-editor/) for å fjerne sensitive kolonner eller [CSV til XLSX-konvertereren](/no/tools/csv-to-xlsx-converter/) for å lage en arbeidsbok.
