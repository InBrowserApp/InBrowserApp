## Slik lager du en Windows-peker fra en PNG

Velg en PNG med gjennomsiktig bakgrunn. Begynn med 32 × 32 piksler for en vanlig peker, eller prøv 48 eller 64 piksler for et større design. Konvertereren sentrerer hele bildet i et kvadrat og fyller ut den korteste siden med gjennomsiktighet. Hvis pekeren ser veldig liten ut, kan du [beskjære tomme marger](../transparent-image-trimmer/) først.

Velg pilspissen eller midten av et trådkors i den forstørrede forhåndsvisningen. Flytt musen over testområdet for å kontrollere plasseringen, og last deretter ned den statiske `.cur`-filen. Bildet blir i nettleseren.

## Hvor skal klikkpunktet være?

Klikkpunktet er den ene pikselen Windows bruker til klikk. Koordinatene begynner ved (0, 0) øverst til venstre. X øker mot høyre og Y nedover. Hvis en pilspiss for eksempel er fire piksler fra venstre kant og to fra toppen, setter du X til 4 og Y til 2. For en markør på 32 × 32 piksler går hver koordinat fra 0 til 31.

## Slik bruker du en CUR-fil i Windows

Lagre filen på et permanent sted. Trykk **Win + R**, skriv inn `main.cpl` og åpne fanen **Pekere**. Velg en rolle som **Normalt utvalg**, velg **Bla gjennom**, åpne CUR-filen og klikk på **Bruk**. Windows kan skalere pekeren etter innstillingene for skjerm og tilgjengelighet.

Å endre navn på en PNG- eller ICO-fil legger ikke til et klikkpunkt. Bruk [ICO-konvertereren](../image-to-ico/) for programikoner. Animerte pekere bruker et annet format, ANI.
