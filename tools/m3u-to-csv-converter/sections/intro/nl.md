## Een afspeellijst omzetten naar een spreadsheet

Open een UTF-8 M3U- of M3U8-bestand om de eerste tien items te bekijken. Download de CSV om nummers op duur te sorteren, dubbele paden te controleren of kanaalgroepen in Excel of LibreOffice te vergelijken. Elke niet-lege regel die niet met `#` begint levert een locatie. Volgorde en herhalingen blijven behouden.

Als bijvoorbeeld `#EXTINF:183,Evening walk` wordt gevolgd door `Music/walk.flac`, bevat de rij titel Evening walk, dat relatieve pad en een duur van 183 seconden. Een gewoon pad zonder metadata laat titel en duur leeg. Gebruik de [M3U-padconverter](/nl/tools/m3u-path-converter/) om mapnamen na verplaatsing aan te passen.

## Welke IPTV-velden zijn opgenomen?

De CSV gebruikt zeven kolommen. Na `title`, `location`, `group` en `duration_seconds` volgen `tvg-id`, `tvg-name` en `tvg-logo`. Titels mogen komma’s bevatten. Een negatieve duur zoals `-1` betekent onbekende lengte en laat de duur leeg. Logo-URL’s worden als tekst geëxporteerd.

De converter leest `group-title` bij een item en ondersteunt `#EXTGRP` voor een reeks kanalen. Een lege groepsopdracht of expliciete groepstitel beëindigt de vorige groep. Speleropties en andere opmerkingen worden weggelaten. Een HLS-manifest met `#EXT-X-`-opdrachten beschrijft een stream en kan hier niet worden geconverteerd. Een kanaal in een gewone lijst kan wel naar een HLS-URL verwijzen.

## De CSV openen in Excel

Importeer de CSV als UTF-8 met komma als scheidingsteken. Stel ID- en locatiekolommen in als tekst om voorloopnullen te behouden en automatische conversies te voorkomen. Formuleachtige cellen worden beschermd met een apostrof. Controleer privé-paden en toegangstokens vóór delen. Bestanden blijven in de browser en media-adressen worden niet benaderd.

Gebruik de [CSV-editor](/nl/tools/csv-editor/) om gevoelige kolommen te verwijderen of de [CSV-naar-XLSX-converter](/nl/tools/csv-to-xlsx-converter/) om een werkmap te maken.
