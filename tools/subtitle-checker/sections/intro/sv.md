## Kontrollera undertexter före leverans

Öppna en SRT- eller WebVTT-fil eller klistra in innehållet. Ställ in gränsvärdena för leveransen och välj **Kontrollera undertexter**. Rapporten visar blocknummer, radnummer i filen och tidskoder för varje anmärkning. Ladda ned CSV-filen för att dela resultatet med den som ska redigera undertexterna.

## Så fungerar kontrollerna

Läshastigheten är antalet synliga tecken delat med blockets visningstid. Mellanslag och skiljetecken räknas. Formateringstaggar och radbrytningar räknas inte. Varje skriven rad mäts separat. Undertextblock överlappar när de visas samtidigt under en del av tiden. Ett block kan sluta precis när nästa börjar.

Förvalen är 20 tecken per sekund, 42 tecken per rad och 0,834 till 7 sekunder per block. Anpassa gränsvärdena till språket och leveranskraven. [Netflix allmänna riktlinjer för tidskodad text](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617-Timed-Text-Style-Guide-General-Requirements) är ett exempel. Både kontrollen och exporten sker i webbläsaren.
