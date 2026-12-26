## Hur mycket lagringsutrymme behöver kamerorna?

Använd den genomsnittliga bithastigheten för strömmen som NVR eller DVR faktiskt spelar in, inklusive ljud om det är aktiverat. Upplösning och bildfrekvens räcker inte för att förutsäga bithastigheten. För kameror med samma schema men olika bithastigheter, summera värdena och dela med antalet kameror.

Ange önskad lagringstid. Om du redan har en inspelare, ange tillgängligt utrymme för film efter formatering, RAID och reserverat utrymme för att se hur länge inspelningar ryms innan äldre klipp skrivs över.

## Exempel med fyra kameror

Fyra kameror med 4 Mbps vardera ger totalt 16 Mbps. Dela med åtta för att omvandla bitar till byte. Vid 2 MB per sekund under 86 400 sekunder använder en dag **172,8 GB**. Enheterna är decimala: 1 TB motsvarar 1 000 GB.

`GB/dag = kameror × Mbps × timmar × 3 600 ÷ 8 000`

För 30 dagars kontinuerlig inspelning behövs **5,184 TB** före overhead. Med 6 TB användbart utrymme ger 6 000 GB delat med 172,8 GB per dag cirka **34,72 dagar**.

## Vad ändras vid rörelseinspelning?

Om händelser täcker en fjärdedel av dagen anger du 6 timmar. Samma kameror använder då 1,296 TB på 30 dagar. Ta med sekunderna före och efter varje utlösning. Kontrollera flera intensiva dagar: rörelse, bildbrus på natten och variabel bithastighet kan öka lagringsbehovet.

Använd [medieinformationsvisaren](/sv/tools/media-info-viewer/) för att kontrollera bithastigheten i ett prov eller [videobithastighetskalkylatorn](/sv/tools/video-bitrate-calculator/) för att uppskatta storleken på ett klipp.
