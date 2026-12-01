## Konvertera GeoPackage till GeoJSON

Öppna en `.gpkg`-fil och välj ett vektorlager eller en attributtabell. Verktyget visar geografiska objekt på en karta och omvandlar valda data till en GeoJSON FeatureCollection. Koordinater i system som stöds omvandlas till longitud och latitud i WGS 84. Attributtabeller exporteras som objekt med geometrivärdet `null`.

## Konvertera GeoJSON till GeoPackage

Öppna en `.geojson`- eller `.json`-fil med koordinater i WGS 84. Du kan använda en FeatureCollection, ett enskilt Feature-objekt eller en fristående geometri. Verktyget skapar en GeoPackage-fil med ett vektorlager som går att öppna i ett GIS-program. Filen innehåller geometri, attribut och en definition av koordinatsystemet WGS 84.

## Så lagras koordinater och attribut

Höjdvärden bevaras om geometrin har en Z-koordinat. I den exporterade GeoJSON-filen anges koordinater med longitud, latitud och eventuell höjd. Objekt och arrayer i GeoJSON-attribut lagras som JSON-text i GeoPackage. Om ett GeoPackage-fält innehåller binära data lagras de som Base64-text i GeoJSON. Attributnamn som krockar eller är reserverade anpassas till kolumnerna i GeoPackage-filen. De ursprungliga GeoJSON-objektens ID:n sparas i en separat kolumn. Förhandsvisningen kan visa ett urval av stora lager. Nedladdningen innehåller hela det valda lagret.

## Konvertera filer utan uppladdning

Konverteringen sker i webbläsaren i båda riktningarna. Prova exemplet för att utforska en GeoPackage-fil med flera lager, eller öppna din egen fil och ladda ned resultatet.
