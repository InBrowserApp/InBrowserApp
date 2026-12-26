## Så klipper du undertexter till ett videoklipp

När du klipper ut ett kort avsnitt ur en längre inspelning använder den ursprungliga undertextfilen fortfarande hela inspelningens tidslinje. Välj SRT- eller WebVTT-filen och ange samma start- och sluttider som du använde i videoredigeraren. Ange slutpositionen på den ursprungliga tidslinjen, inte klippets längd. Lämna sluttiden tom för att behålla allt efter starttiden.

Kontrollera de nya tidsangivelserna och ladda ner filen. För spelare som hittar undertexter med hjälp av filnamnet, lägg video- och undertextfilen i samma mapp med matchande namn, till exempel `demo.mp4` och `demo.srt`.

## Vad händer vid klippställena?

För ett klipp från **01:30 till 02:00** visas en undertext från 01:32–01:35 vid 00:02–00:05. De två sekunderna utan undertexter i början bevaras. Tider kan också anges i sekunder med upp till tre decimaler: 90.5 och 01:30.500 anger samma ögonblick.

En undertext från 01:29 till 01:31 behålls från 00:00 till 00:01. Undertexter som slutar exakt vid 01:30 eller börjar exakt vid 02:00 utesluts. Hela texten i en undertext som överlappar ett klippställe behålls. Kontrollera orden mot ljudet.

## Filformat och tidsangivelser

Den nedladdade filen använder UTF-8 och det ursprungliga undertextformatet. SRT-poster numreras om från 1. Fristående WebVTT-filer behåller cue-identifierare och positionering. Strömningssegment med X-TIMESTAMP-MAP behöver först en fristående tidslinje.

Använd [Klipp video](/sv/tools/video-trimmer/) för att klippa själva videon. Om undertexterna gradvis kommer ur synk under uppspelningen kan du använda [Synkronisera undertexter](/sv/tools/subtitle-drift-fixer/) för att korrigera förskjutningen.
