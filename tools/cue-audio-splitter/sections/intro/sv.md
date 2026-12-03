## Så delar du upp ett FLAC- eller WAV-album med en CUE-fil

1. Välj eller släpp hela albumets ljudfil och den tillhörande `.cue`-filen. Du kan lägga till båda på en gång eller en i taget.
2. Kontrollera titlar, starttider och längder i spårlistan. Om tiderna verkar fel, byt till CUE-filen som följde med albumet.
3. Välj **Dela upp i spår**. Ladda ner spåren var för sig eller välj **Ladda ner allt som ZIP** för att spara alla samtidigt.

FLAC-album ger FLAC-spår och PCM-WAV-album ger WAV-spår. Verktyget stöder ljud med 16 eller 24 bitar och bevarar ljudsamplingar, samplingsfrekvens och kanaler. Filnamnen innehåller spårnummer och titel. Taggarna innehåller titel, artist, album och spårnummer när uppgifterna finns. Filerna bearbetas på din enhet.

## Så anger CUE-filen spårgränserna

En CUE-fil är en textfil som listar spåren i en enda inspelning. Varje `INDEX 01` anger ett spårs start i minuter, sekunder och CD-ramar. Till exempel betyder `03:12:37` 3 minuter, 12 sekunder och 37/75 av en sekund. Verktyget använder tiderna för att dela ljudet vid motsvarande samplingar.

Ljudet från mellanrummets början vid `INDEX 00` till nästa `INDEX 01` följer med föregående spår. Ljudet före det första spårets start följer med spår 1, så att hela inspelningen bevaras. Om CUE-filen listar flera filer behöver du en CUE-fil för just den albumfil du vill dela upp.

## Varför visas vissa låttitlar med konstiga tecken?

Äldre CUE-filer kan använda en regional teckenkodning. Om alternativet **Teckenkodning för CUE-filen** visas väljer du den kodning som visar titlarna korrekt innan du delar upp albumet. Du kan också spara CUE-filen som UTF-8 i en textredigerare och öppna den igen.
