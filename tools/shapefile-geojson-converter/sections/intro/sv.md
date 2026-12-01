## Konvertera en Shapefile till GeoJSON

Öppna en Shapefile i ett ZIP-arkiv eller välj de tillhörande filerna tillsammans. Filen `.shp` innehåller geometrin och filen `.dbf` innehåller attributen. Lägg till en `.prj`-fil så att konverteraren kan omprojicera koordinaterna till WGS 84. Ta även med en `.cpg`-fil om den ingår i datamängden för att ange teckenkodningen för textattributen. Utan projektionsfil tolkas koordinater inom giltiga intervall för longitud och latitud som WGS 84. Om källan innehåller flera lager väljer du ett lager, granskar förhandsvisningen och laddar ned motsvarande GeoJSON.

## Konvertera GeoJSON till en Shapefile i ZIP-format

Öppna GeoJSON med WGS 84-koordinater i ordningen longitud, latitud. Ladda ned ZIP-arkivet och packa upp filerna i samma mapp innan du öppnar `.shp`-filen i ett GIS-program. Varje lager innehåller geometri, ett index, en DBF-attributtabell, en projektionsfil för WGS 84 och en fil för UTF-8-kodning. Om källan innehåller olika geometrityper sparas punkter, linjer och polygoner i separata lager. GeoJSON-objekt utan geometri hoppas över.

## Vad ändras vid konverteringen?

Varje Shapefile-lager använder en geometrityp. DBF begränsar fältnamn till 10 byte. Långa namn kan förkortas. Komplexa värden i GeoJSON-attribut kan få ett annat format eller utelämnas. Shapefile exporteras med tvådimensionell geometri. Spara källfilen om du behöver de ursprungliga fältnamnen, nästlade värden eller höjduppgifter. Hela konverteringen sker i webbläsaren.
