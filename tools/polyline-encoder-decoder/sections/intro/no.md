## Slik dekoder du en rute

Velg **Dekod** og lim inn den rå kodede polylinjen fra et rutesvar. Kopier koordinatene eller kontroller formen på kartet uten nett. Hver linje begynner med breddegrad, deretter lengdegrad. GeoJSON bruker motsatt rekkefølge. Hvis du allerede har en GeoJSON-rute, kan du åpne den i [GeoJSON-viseren](../geojson-viewer/).

[Google Maps-eksempelet](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=no) med fem desimaler dekodes til tre punkter:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

For å gjøre det motsatte, velg **Kod** og angi ett par per linje. Skill verdiene med komma, eller bruk semikolon med desimalkomma som i `38,5; -120,2`. Tomme linjer hoppes over. Rekkefølgen på punktene er viktig.

## Hvilken presisjon skal jeg velge?

Bruk **5** for Googles standardformat for kodede polylinjer og **6** for `polyline6` fra tjenester som OSRM. Strengen lagrer ikke denne innstillingen. Feil presisjon kan gi gyldige koordinater som er ti ganger for små eller for store. Kontroller et kjent punkt før du bruker resultatet.

Kodingen avrunder koordinatene til valgt presisjon og lagrer endringene mellom punktene. Dekodingen kan ikke gjenopprette sifre som gikk tapt ved avrunding. Kartet forbinder punktene uten å slå opp veier eller sende koordinater til en kartserver.

## Hvorfor kan ikke en polylinje dekodes?

En omvendt skråstrek i en JSON-streng vises som `\\`. Tolk først JSON-dataene og lim inn den faktiske verdien med én omvendt skråstrek per escape-par. Ikke ta med anførselstegn eller en URL-kodet verdi. Verktøyet håndterer todimensjonale polylinjer i Google-format, ikke HERE Flexible Polyline.

For et GPX-spor, legg til kolonneoverskrifter for breddegrad og lengdegrad og bruk [CSV til GPX-konvertereren](../csv-to-gpx-converter/).
