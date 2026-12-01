## Så visar du koordinater från CSV och Excel på kartan

Öppna en CSV-, XLSX- eller XLS-fil. Placera kolumnrubrikerna på den första ifyllda raden och lägg latitud och longitud i separata kolumner. Välj kalkylblad om arbetsboken innehåller flera blad. Verktyget känner igen rubriker som `latitude` och `longitude`. Om du använder andra rubriker kan du välja kolumnerna själv. Välj en etikettkolumn för att se namnet när du granskar en punkt på kartan. Om en CSV-fil inte går att öppna, spara den som CSV UTF-8 i ditt kalkylprogram och försök igen.

## Vilka koordinater kan jag visa?

Använd latitud och longitud i WGS 84, angivna i decimalgrader. För New York kan du till exempel använda latitud `40.7128` och longitud `-74.0060`. Latituden går från −90 till 90 och longituden från −180 till 180. Om tabellen använder X och Y väljer du X för longitud och Y för latitud. Rader med saknade eller ogiltiga koordinater räknas under Överhoppade rader. Omvandla adresser och öst- och nordkoordinater från projicerade koordinatsystem innan du använder verktyget.

## Vad sparas i GeoJSON-filen?

Ladda ned punkterna på kartan som en GeoJSON-FeatureCollection. Koordinaterna sparas med longitud först och latitud sedan. Varje punkt som exporteras innehåller värdena från den ursprungliga raden som egenskaper. Öppna resultatet i ett GIS-program eller en annan GeoJSON-visare. Kartan och filbearbetningen fungerar i webbläsaren.
