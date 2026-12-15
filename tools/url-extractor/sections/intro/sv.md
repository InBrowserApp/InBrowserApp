## Så extraherar du länkar ur text

Klistra in en chatt, ett nyhetsbrev eller anteckningar i Markdown i fältet **Källtext**. Webbadresserna visas i samma ordning som i texten, en per rad. Verktyget söker i webbläsaren utan att öppna länkarna. Om du ändrar källtexten uppdateras listan direkt.

Välj **Prova exempel** för att se hur det fungerar. Ur `Läs [guiden](https://example.org/guide).` hämtar verktyget `https://example.org/guide`. Samma adress på den sista raden räknas som en ny träff. När **Ta bort dubbletter** är aktiverat visas bara den första förekomsten av varje adress i listan. Avmarkera alternativet för att behålla alla förekomster, till exempel om du vill se hur ofta en källa nämns.

## Vilka adresser kommer med?

Verktyget hittar adresser som börjar med `http://`, `https://` eller `www.`. Det hoppar över e-postadresser, relativa sökvägar som `/guide` och fristående domännamn som `example.org`. När du kopierar från en webbsida behöver du få med själva adresserna. Länktexten ”Läs mer” innehåller i sig ingen webbadress.

Skiljetecken runt en länk och avslutande parenteser utan motsvarande inledande parentes brukar utelämnas. Parenteser inne i en länk som `https://example.org/wiki/Paris_(Texas)` finns kvar. I vanlig text kan det vara oklart var en adress slutar. Om en avslutande punkt eller ett frågetecken hör till adressen bör du jämföra den med källtexten innan du använder listan.

## Kopiera länkarna eller spara en textfil

Välj **Kopiera** för att lägga listan i urklipp. Sedan kan du klistra in den i ett kalkylark eller ett dokument. Med **Spara TXT** sparar du samma lista som en textfil i UTF-8. Källtexten är oförändrad i båda fallen.

Verktyget behåller stavning, frågeparametrar och fragment. I `www.example.org/news?id=7#today` finns både artikelns id och hänvisningen till avsnittet kvar. Skillnader i stora och små bokstäver, parametrar eller ett avslutande snedstreck gör att adresserna räknas som olika länkar.

Använd [Ta bort spårningsparametrar från URL:er](/sv/tools/url-tracking-cleaner/) för att ta bort kampanjparametrar från länkar som börjar med `http://` eller `https://`. Adresser som börjar direkt med `www.` lämnas oförändrade. Med [URL-parser och byggare](/sv/tools/url-parser-builder/) kan du granska en fullständig URL i taget.
