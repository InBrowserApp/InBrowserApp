## Slik viser du koordinater fra CSV og Excel på kartet

Åpne en CSV-, XLSX- eller XLS-fil. Sett kolonneoverskriftene i den første utfylte raden, og bruk egne kolonner for breddegrad og lengdegrad. Velg ark hvis arbeidsboken inneholder flere. Verktøyet gjenkjenner overskrifter som `latitude` og `longitude`. Hvis du bruker andre overskrifter, velger du kolonnene selv. Velg en etikettkolonne for å vise navnet når du undersøker et punkt på kartet. Hvis en CSV-fil ikke kan åpnes, lagrer du den som CSV UTF-8 i regnearkprogrammet og prøver på nytt.

## Hvilke koordinater kan jeg vise?

Bruk breddegrad og lengdegrad i WGS 84, angitt i desimalgrader. For New York er breddegraden for eksempel `40.7128` og lengdegraden `-74.0060`. Breddegraden går fra −90 til 90, og lengdegraden fra −180 til 180. Hvis tabellen bruker X og Y, velger du X for lengdegrad og Y for breddegrad. Rader med manglende eller ugyldige koordinater telles under Rader hoppet over. Konverter adresser og øst- og nordkoordinater fra projiserte koordinatsystemer før du bruker verktøyet.

## Hva lagres i GeoJSON-filen?

Last ned punktene på kartet som en GeoJSON-FeatureCollection. Koordinatene lagres med lengdegrad først og breddegrad etterpå. Hvert eksporterte punkt inneholder verdiene fra den opprinnelige raden som egenskaper. Åpne resultatet i et GIS-program eller i en annen GeoJSON-viser. Kartet og filbehandlingen fungerer i nettleseren.
