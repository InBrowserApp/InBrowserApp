## Så förenklar du en GeoJSON-fil

Öppna en GeoJSON-fil med longitud och latitud i WGS 84. Ange hur stor andel av brytpunkterna du vill behålla och tillämpa förenklingen. Växla mellan Original och Förenklad på kartan, jämför antalet brytpunkter och filstorlekarna och ladda ned den förenklade GeoJSON-filen. Genom att förenkla linjer och polygongränser kan filen läsas in snabbare på en webbkarta.

## Vad betyder procentvärdet?

Procentvärdet gäller de brytpunkter som kan tas bort. Med 35 % behåller verktyget till exempel ungefär 35 % av dessa punkter. Linjeändar och förgreningspunkter som måste vara kvar kan höja den totala andelen. Sammanfallande gemensamma gränser förenklas tillsammans. Verktyget försöker behålla varje polygonobjekt. Små hål och delar av flerdelade objekt kan förlora detaljer.

## Det här behålls i förenklad GeoJSON

Verktyget behåller objektens ID:n och egenskaper samt koordinaterna för punktobjekt. Förenklade linjer och polygoner använder longitud och latitud. Använd originalfilen om du behöver höjdvärden för de geometrierna. Granska resultatet i den kartskala du tänker använda innan du väljer ett lågt procentvärde. Originalfilen, kartförhandsvisningen och bearbetningen stannar i webbläsaren.
