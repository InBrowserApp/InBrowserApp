## Konverter Google Maps-tidslinjen til GPX

Bruk tidslinjeeksporten på telefonen. På Android finner du tidslinjen under Posisjon i Innstillinger.

**iPhone** · Google Maps → Innstillinger → Posisjon og personvern / Personlig innhold

Menynavn varierer med versjonen. Åpne den opprettede `Timeline.json` eller `location-history.json` her. Konvertereren leser lokalt uten å hente et kart.

La datoene stå tomme for hele filen, eller velg en start- eller sluttdato og bruk intervallet. Begge datoene er inkludert og bruker UTC. Kontroller tidsrommet og last ned GPX 1.1-sporet. Du kan se det i [GPX-visningen](/no/tools/gpx-viewer/) eller [konvertere til CSV](/no/tools/gpx-to-csv-converter/) for et regneark.

## Hvilke posisjoner og tider er med?

Konvertereren leser `timelinePath`-punkter fra `semanticSegments` eller en liste på toppnivå. Noen eksporter lagrer et punkt som `35.68°, 139.76°` med egen tid. Andre bruker `geo:35.68,139.76` og en minuttforskyvning fra starten av segmentet.

Et segment som starter `2024-03-01T00:55:00+01:00` starter for eksempel kl. 23:55 UTC 29. februar. Et punkt ti minutter senere faller 1. mars kl. 00:05 UTC. Et filter for 1. mars inkluderer bare det siste punktet.

## Hvorfor er det hull i sporet?

Hver bane holdes atskilt. Et ugyldig eller bortfiltrert punkt starter også et brudd. Besøk, aktivitetssammendrag og eldre Takeout-data `Records.json` er utelatt. Konvertereren gjetter ikke manglende posisjoner eller rekonstruerer veier mellom punktene.

Den nedlastede filen kan avsløre hjemmet eller arbeidsplassen din. Bruk [GPX-sportrimmeren](/no/tools/gpx-track-trimmer/) til å fjerne sensitive endepunkter før deling.
