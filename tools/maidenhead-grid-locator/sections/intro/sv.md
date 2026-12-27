## Hitta din Maidenhead-ruta

Ange först latitud och sedan longitud i decimalgrader. Till exempel ger `41.7148, -72.727` resultatet `FN31pr` med sex tecken. Om du använder decimalkomma, skilj koordinaterna med semikolon: `41,7148; -72,727`. Omvandla grader, minuter och sekunder med [koordinatomvandlaren](../dms-coordinate-converter/).

Radioamatörer använder Maidenhead-lokatorer, även kallade QTH-lokatorer, för att utbyta ungefärliga positioner vid kontakter och i tävlingsloggar. En lokator beskriver ett område. `fn31PR` ger områdets mittpunkt, ungefär `41.7291667, -72.7083333`. Stationens ursprungliga koordinater kan inte återskapas från koden.

## Hur exakt är en lokator?

Varje par kodar först longitud och sedan latitud. Fler par minskar området och ger en mer exakt position. Välj den precision som motstationen eller tävlingsreglerna kräver.

- `FN` är ett fält på 20° longitud och 10° latitud.
- `FN31` är en ruta på 2° gånger 1°.
- `FN31pr` är en delruta på 5 gånger 2,5 bågminuter.
- `FN31pr21` är en utökad ruta på 30 gånger 15 bågsekunder.

Bredden i kilometer minskar mot polerna. En punkt på en inre gräns tillhör cellen norr eller öster om gränsen. För de yttre gränserna +90° och +180° används sista raden och kolumnen.

## Avstånd och bäring mellan rutor

Ange en andra lokator för att uppskatta det kortaste ytavståndet på WGS 84-ellipsoiden. Den initiala bäringen mäts medurs från geografisk nord, med start i den första rutans mittpunkt. Båda ändpunkterna är rutornas mittpunkter även om du angav koordinater. En ändrad lokatorlängd kan därför ändra uppskattningen.

Avståndet modellerar inte radiovågsutbredning. För kända stationspositioner, använd i stället [avstånd mellan GPS-koordinater](../latitude-longitude-distance-calculator/). Alla beräkningar sker lokalt utan att din position efterfrågas.
