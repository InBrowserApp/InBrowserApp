## Spela upp en CD-avbild i BIN/CUE-format

1. Välj `.cue`-filen och tillhörande `.bin`-filer eller dra och släpp dem på sidan. Om skivan är uppdelad i flera BIN-filer väljer du dem tillsammans. Du kan lägga till filer som saknas när spelaren ber om dem.
2. Välj ett spår i listan för att spela upp det, eller tryck på uppspelningsknappen för att börja med det första spåret. Använd tidslinjen för att hoppa till en viss del av spåret.
3. Välj **Öppna en annan skiva** för att växla till en annan avbild.

## Vad är BIN- och CUE-filer?

CUE-filen talar om för spelaren vilken fil varje spår ligger i och var det börjar. BIN-filerna innehåller själva skivsektorerna. Om CUE-filen till exempel anger `Album (Track 02).bin` ska du välja den filen tillsammans med CUE-filen. Om CUE-filen innehåller titlar och artister visas de i spårlistan. Annars visas de ursprungliga spårnumren.

## Vilka skivavbilder fungerar?

Spelaren stöder ljud-CD-avbilder som har sparats i en enda BIN-fil eller delats upp i flera BIN-filer. På skivor med både data och CD-ljud, till exempel klassiska PC-spel med musik i separata ljudspår, visar spelaren ljudspåren och hoppar över dataspåren. Använd en annan spelare för CUE-filer som hänvisar till komprimerade musikfiler. CUE-filen måste ange ljudfilerna som `BINARY` (PCM med byteordningen little endian).

En vanlig ISO-avbild innehåller oftast ett dataspår. Du kan bläddra bland filerna i spåret med Visare för ISO- och ISZ-filer. För filer i dataspåret på en BIN/CUE-avbild använder du Visare för BIN- och CUE-filer. Båda finns bland de relaterade verktygen.

## Laddar spelaren upp min musik?

Uppspelningen sker på din enhet. Spelaren läser CUE-filen och använder bara ljuddata för det valda spåret. Hela skivan behöver därför inte läsas in i minnet när du öppnar en stor BIN-fil.
