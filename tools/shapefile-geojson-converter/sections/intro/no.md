## Konverter en Shapefile til GeoJSON

Åpne en Shapefile i et ZIP-arkiv, eller velg de tilhørende filene sammen. Filen `.shp` inneholder geometrien, og filen `.dbf` inneholder egenskapene. Legg til projeksjonsfilen `.prj` slik at koordinatene kan omprojiseres til WGS 84. Ta også med `.cpg`-filen hvis datasettet har en slik fil for tegnkodingen til tekstegenskapene. Uten projeksjonsfil tolkes koordinater innenfor gyldige intervaller for lengdegrad og breddegrad som WGS 84. Hvis kilden inneholder flere lag, velger du et lag, sjekker forhåndsvisningen og laster ned den tilhørende GeoJSON-filen.

## Konverter GeoJSON til en Shapefile i ZIP-format

Åpne GeoJSON med WGS 84-koordinater i rekkefølgen lengdegrad, breddegrad. Last ned ZIP-arkivet og pakk ut alle filene i samme mappe før du åpner `.shp`-filen i et GIS-program. Hvert lag inneholder geometri, en indeks, en DBF-egenskapstabell, en projeksjonsfil for WGS 84 og en fil for UTF-8-koding. Hvis kilden har flere geometrityper, lagres punkter, linjer og polygoner i egne lag. GeoJSON-objekter uten geometri hoppes over.

## Hva endres under konverteringen?

Hvert Shapefile-lag bruker én geometritype. DBF begrenser feltnavn til 10 byte. Lange navn kan forkortes. Sammensatte verdier for GeoJSON-egenskaper kan lagres i en annen form eller utelates. Shapefile eksporteres med todimensjonal geometri. Ta vare på kildefilen hvis du trenger de opprinnelige feltnavnene, nøstede verdier eller høydeopplysninger. Hele konverteringen skjer i nettleseren.
