## Hur mycket utrymme tar en timmes ljud?

En timme PCM i stereo med 48 kHz och 24 bitar använder **1036,8 MB** ljuddata. Vid en total bithastighet på 128 kbps använder en timme MP3 cirka **57,6 MB**. Planera en inspelning genom att välja **Inspelningstid** och ange ledigt utrymme på inspelaren eller minneskortet.

## Så beräknar du storleken på en WAV-fil

För okomprimerad PCM multiplicerar du antalet sampel per sekund med antalet lagrade bitar per sampel och antalet kanaler. Multiplicera med längden i sekunder och dividera med åtta för att omvandla bitar till byte.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` byte

Räkna alla kanaler du spelar in. Fyra monomikrofoner och en separat stereomix ger sex kanaler. Om inspelaren lagrar 24 giltiga bitar i en 32-bitars behållare väljer du 32. Kontrollera kodningen i en befintlig exempelfil med [visaren för medieinformation](/sv/tools/media-info-viewer/).

## Hur länge kan jag spela in?

Dividera tillgängliga byte med byte per sekund. En decimal GB är 1000 MB, medan en GiB är 1024 MiB. En MiB innehåller 1048576 byte. Vid 128 kbps räcker 1 GB till cirka **17 timmar och 21 minuter**, utöver extra data. Kontrollera inspelarens gränser för filstorlek och inspelningssession och lämna plats för metadata.

För MP3, AAC eller Opus använder du den totala bithastigheten för alla kanaler. Vid variabel bithastighet beror genomsnittet på ljudet. Även FLAC varierar med innehållet. Använd ett genomsnitt från en liknande inspelning för att uppskatta storleken.
