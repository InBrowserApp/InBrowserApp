## Exportera Kindle-markeringar och anteckningar till Markdown

Om din Kindle lagrar en fil med namnet `My Clippings.txt`, anslut den via USB och leta i mappen documents. Kopiera filen till datorn och öppna den här. Filnamnet kan variera med enhetens språk. Du kan också börja med att klistra in några fullständiga poster.

Välj en bok eller låt alla böcker vara valda. Kopiera Markdown till en anteckning eller spara `.md`-filen i ett Obsidian-valv. Kontrollera den renderade layouten genom att klistra in resultatet i [Markdown-förhandsgranskaren](/sv/tools/markdown-previewer/).

## Så grupperas posterna

Varje block börjar med bokraden, följd av en rad som börjar med ett bindestreck och oftast innehåller en plats och ett datum. Tio likhetstecken (`==========`) skiljer posterna åt. Ett urklipp med titeln `Field Notes (A. Reed)` och texten `Look for the tide line.` ger till exempel rubriken `## Field Notes (A. Reed)`, ursprungliga metadata som en listpunkt och citatet `> Look for the tide line.`.

Hela bokraden, inklusive författaren om en sådan finns, identifierar gruppen. Böcker visas i den ordning de först förekommer. Inom varje bok behålls filordningen, upprepade poster och bokmärken utan text. Metadata behåller sitt ursprungliga språk, så ett byte av enhetsspråk kräver ingen översättning av datum eller platsangivelser.

## Varför en markering kan saknas

Kontrollera först källfilen. Den kan vara äldre än dina senaste markeringar eller innehålla ett meddelande om förlagets urklippsgräns. Konverteraren läser bara den lokala filen och kan inte återställa saknad text eller synkronisera ditt Amazon-konto. En anteckningsbok som exporterats som HTML eller en CSV-tabell använder ett annat format.

Om ett block saknar titel eller metadatarad, kontrollera de angivna blocknumren i originalfilen. Räkna icke-tomma block från 1. Markdown-skiljetecken escapes vid behov så att text inte blir formatering. Granska privata anteckningar innan du delar en fil eller [konverterar den till PDF](/sv/tools/markdown-to-pdf-converter/).
