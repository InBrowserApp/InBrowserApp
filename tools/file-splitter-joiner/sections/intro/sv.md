## Så delar du en fil

Välj en fil under **Dela fil** och ange maximal delstorlek. En fil på 250 MiB delad vid 100 MiB ger två delar på 100 MiB och en på 50 MiB. Ladda ned delarna var för sig eller använd **Ladda ned delar som ZIP** för att spara dem tillsammans. Packa upp ZIP-filen för att få separata delar att överföra.

## Så sammanfogar du numrerade fildelar

Öppna **Sammanfoga delar** och välj alla delar av en fil. Verktyget läser delnumren ur filnamnen och sorterar delarna numeriskt. Det stöder namn som `backup.bin.part001-of-003` och enkla numrerade suffix som `backup.bin.001`. När uppsättningen är klar väljer du **Ladda ned sammanfogad fil** för att få tillbaka `backup.bin`.

## Kontrollera att alla delar finns

Behåll varje genererat filnamn med nummer och totalt antal. I en uppsättning på tre visar `backup.bin.part001-of-003` och `backup.bin.part002-of-003` att del 3 saknas. Namn med enkla suffix som `.001` anger ordningen. Välj hela uppsättningen inklusive sista delen när du sammanfogar detta format. Delning och sammanfogning bearbetar råa byte på din enhet.
