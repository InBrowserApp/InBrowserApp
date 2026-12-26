## Slik klipper du undertekster til et videoklipp

Når du klipper ut en kort del av et lengre opptak, bruker den opprinnelige undertekstfilen fortsatt tidslinjen til hele opptaket. Velg SRT- eller WebVTT-filen og angi de samme start- og sluttidene som du brukte i videoredigeringsprogrammet. Bruk sluttposisjonen på den opprinnelige tidslinjen, ikke lengden på klippet. La sluttfeltet stå tomt for å beholde alt etter starten.

Kontroller de nye tidskodene og last ned filen. For avspillere som finner undertekster etter navn, legger du videoen og undertekstfilen i samme mappe med samsvarende navn, for eksempel `demo.mp4` og `demo.srt`.

## Hva skjer ved klippepunktene?

For et klipp fra **01:30 til 02:00** vises en undertekst fra 01:32–01:35 ved 00:02–00:05. De to første sekundene uten undertekst beholdes. Du kan også angi sekunder med opptil tre desimaler, slik at 90.5 og 01:30.500 angir samme tidspunkt.

En undertekst fra 01:29 til 01:31 beholdes fra 00:00 til 00:01. Undertekster som slutter nøyaktig ved 01:30 eller starter nøyaktig ved 02:00, utelates. Verktøyet beholder hele teksten i en undertekst som krysser et klippepunkt. Kontroller ordene mot lyden.

## Filformater og tidsangivelser

Den nedlastede filen bruker UTF-8 og det opprinnelige undertekstformatet. SRT-oppføringer nummereres på nytt fra 1. Frittstående WebVTT-filer beholder identifikatorer og plassering for undertekstene. Strømmesegmenter med X-TIMESTAMP-MAP trenger først en frittstående tidslinje.

Bruk [Videoklipper](/no/tools/video-trimmer/) til å klippe selve videoen. Hvis undertekstene gradvis kommer ut av synk under avspilling, kan du bruke [Synkronisering av undertekster](/no/tools/subtitle-drift-fixer/) til å korrigere forskyvningen.
