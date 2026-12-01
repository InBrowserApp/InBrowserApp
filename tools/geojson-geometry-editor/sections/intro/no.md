## Slik redigerer du GeoJSON på kartet

Åpne en GeoJSON- eller JSON-fil og velg et objekt. Flytt et knekkpunkt ved å dra håndtaket på kartet eller skrive inn lengdegrad og breddegrad. Velg en del eller ring for å redigere en flerdelt geometri eller et hull i et polygon. Du kan sette inn et knekkpunkt mellom to nabopunkter eller fjerne et punkt så lenge det er nok punkter igjen til at geometrien er gyldig. Du kan angre og gjenopprette fullførte endringer.

## Slik tegner du et punkt, en linje eller et polygon

Start med et tomt kart eller legg til et nytt objekt i filen du har åpen. Velg geometritype og klikk på kartet for å plassere punktene. En linje trenger minst to punkter, og et polygon trenger minst tre. Fullfør tegningen for å lagre geometrien. Polygonringen lukkes automatisk.

## Dette beholdes i GeoJSON-eksporten

Last ned GeoJSON for å lagre en FeatureCollection. Eksisterende objekt-ID-er og egenskaper forblir knyttet til geometriene sine. Når du flytter et knekkpunkt, beholdes ekstra koordinatverdier som høyde. Koordinatene er i WGS 84 med lengdegrad først og breddegrad etterpå. Åpne resultatet i et GIS eller en kartapp. Filen, kartet og redigeringen blir værende i nettleseren.
