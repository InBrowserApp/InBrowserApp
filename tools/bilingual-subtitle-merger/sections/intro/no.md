## Slik slår du sammen undertekster på to språk

1. Velg to undertekstfiler for samme video. Begge feltene godtar SRT og WebVTT.
2. Velg filen for språket du vil lese først, under **Øverste undertekster**. Velg **Bytt undertekstrekkefølge** hvis du heller vil ha det andre språket øverst.
3. Se over den tospråklige forhåndsvisningen og velg **Last ned SRT**. Begge undertekstfilene og den sammenslåtte filen blir værende på enheten din.

## Slik kombineres overlappende undertekster

Verktøyet bruker tidspunktene i undertekstene til å avgjøre hvilke tekster som vises samtidig. Hvis én undertekstblokk vises fra sekund 2 til 6 og den andre fra sekund 4 til 8, vises begge språkene fra sekund 4 til 6. Fra sekund 2 til 4 vises den første blokken alene, og fra sekund 6 til 8 vises den andre alene. Dette fungerer også når en lengre blokk overlapper flere kortere blokker i det andre språket.

## Klargjør filene for et lesbart resultat

Bruk undertekstfiler for samme klippversjon av videoen og synkroniser dem før du slår dem sammen. SRT-filen beholder teksten og enkel formatering som fet skrift, kursiv og understreking. Plasseringer, stilark og undertekst-ID-er fra WebVTT hører til kildefilen. Verktøyet leser filer i UTF-8 eller i UTF-16 med byteordensmerke (BOM). Det lagrer SRT-filen i UTF-8. Bruk **Undertekstkonverterer** hvis du vil åpne en fil med eldre tegnkoding eller konvertere et annet tekstbasert undertekstformat.
