## Så öppnar du en GeoTIFF-fil

Välj en .tif- eller .tiff-fil eller dra filen till visaren. Välj **Prova ett exempel** om du vill testa utan en egen fil. Exemplet är ett litet, genererat höjdraster. Förhandsvisningen och rasterinformationen bearbetas på din enhet. Filen laddas aldrig upp.

## Visa rastret eller ett enskilt band

Under **Visning** kan du växla mellan färgbilden, om en sådan finns, och enskilda band. För ett enskilt band fördelas värdena över hela gråskalan så att detaljerna syns tydligare. I förhandsvisningen av ett enskilt band är pixlar med filens NoData-värde genomskinliga. Stora raster återges med färre pixlar. Zooma in för att granska detaljer och välj **Visa hela rastret** för att återgå till hela bilden.

## Exportera GeoTIFF som PNG

Välj färgbilden eller bandet du vill dela och välj **Ladda ned PNG**. Filen innehåller hela den återgivna förhandsvisningen oavsett zoomnivå och behåller genomskinliga områden. Måtten bredvid knappen gäller PNG-filen. För stora raster skapas en förhandsvisning med ett urval av pixlar och högst 1 400 pixlar på den längsta sidan. PNG-filen innehåller de pixlar som visas. Rastervärdena från källan, koordinatreferenssystemet och georefereringen finns kvar i GeoTIFF-filen.

## Läs metadata i en GeoTIFF-fil

GeoTIFF lagrar ett raster tillsammans med uppgifter om var pixlarna finns på jorden. Pixelmåtten och antalet band hjälper dig att identifiera datamängden. Koordinatreferenssystemet (CRS) och utbredningen hämtas från filens inbäddade metadata. Utbredningen anges i det ursprungliga koordinatsystemet, till exempel i grader eller i projicerade enheter som meter. En vanlig TIFF-fil går också att öppna som bild. Om geografiska metadata inte finns anges att de saknas.
