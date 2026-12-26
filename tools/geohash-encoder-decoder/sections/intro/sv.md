## Omvandla koordinater till en Geohash

Ange först latitud och sedan longitud i decimalgrader. Till exempel ger `42.6, -5.6` koden `ezs42` med fem tecken. Om du använder decimaltecken som komma anger du `42,6; -5,6`. För koordinater i grader, minuter och sekunder använder du först [omvandlaren för latitud och longitud](/sv/tools/dms-coordinate-converter/).

För att avkoda en Geohash klistrar du in koden och kopierar mittpunkten eller något av hörnen. Koordinatparen anges alltid i ordningen **latitud, longitud**. GeoJSON använder omvänd ordning. Alla omvandlingar sker i webbläsaren utan att koordinater skickas till en karttjänst.

## Varför skiljer sig den avkodade punkten?

En Geohash identifierar en rektangulär rutnätscell. Avkodning av `ezs42` ger mittpunkten `42.60498046875, -5.60302734375`. Alla punkter i cellen delar samma kod, så den ursprungliga punkten kan inte återskapas från enbart koden. De sydvästra och nordöstra hörnen beskriver den omslutande rektangeln.

## Hur påverkar längden precisionen?

Geohash delar växelvis longitud och latitud, med början i longitud. Varje tecken kodar fem beslut och delar den föregående cellen i 32 mindre celler. En kortare kod ger en större överordnad cell. Den visade storleken uppskattar bredden vid mittpunktens latitud och höjden längs en meridian med en sfärisk jordmodell. Cellerna blir smalare mot polerna.

Närliggande punkter kan hamna på varsin sida av en rutnätsgräns och ha mycket olika prefix. För att mäta avstånd använder du [GPS-avståndskalkylatorn](/sv/tools/latitude-longitude-distance-calculator/) med de ursprungliga koordinaterna.
