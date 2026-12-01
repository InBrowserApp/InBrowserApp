## Projicera om GeoJSON-filer

Öppna en eller flera .geojson- eller .json-filer. Lämna ”Källkoordinatsystem” tomt för att använda koordinatreferenssystemet som anges i varje fil. Filer utan angivet system använder WGS 84. Om du vet vilket källkoordinatsystem som ska användas kan du ange det för alla filer samtidigt. Ange ett målkoordinatsystem, välj ”Projicera om filer” och ladda ned ett resultat eller ZIP-filen.

## Vilka koordinatsystem kan jag använda?

Välj en vanlig EPSG-kod som EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) eller koden för en UTM-zon i WGS 84. Du kan också ange en PROJ-sträng eller WKT-definition som stöds. Verktyget transformerar de två första koordinatvärdena och bevarar eventuella höjd- och mätvärden. Geografiska koordinater anges med longitud först och sedan latitud. Plan­koordinater anges med östkoordinat först och sedan nordkoordinat.

## När ska jag välja WGS 84 för resultatet?

Använd EPSG:4326 för GeoJSON enligt RFC 7946 med longitud och latitud. Med andra målkoordinatsystem innehåller GeoJSON-filen en CRS-angivelse för kompatibla GIS-program. Filerna, koordinattransformationerna och ZIP-filen stannar i webbläsaren.
