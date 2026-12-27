## Hur skapar jag en vindros från ett kalkylblad?

Klistra in en observation per rad med vindriktningen först och vindhastigheten sedan. Raden `270;4` betyder vind från väster (W) med hastigheten 4 i den valda enheten. Både 0° och 360° betyder norr. Om dina data anger vart vinden blåser lägger du till 180° och drar sedan av 360° om resultatet är 360° eller mer.

Välj den enhet som används i mätningarna och ange gränsvärdena i samma enhet. Ett byte av etikett räknar inte om värdena. Använd observationer med jämna mellanrum om procenttalen ska visa andelar av tiden. Varje rad väger lika tungt, så perioder med tätare mätningar får större betydelse.

## Hur läser jag av vindriktning och hastighetsklasser?

Varje stapel pekar åt det håll som vinden kom från. Längden visar hur ofta vinden kom från den sektorn. Färgerna delar in stapeln i hastighetsklasser med de lägsta hastigheterna närmast mitten. Läs av procenttalen med hjälp av avståndet mellan ringarna.

Med åtta sektorer sträcker sig nordsektorn från 337,5° till och med 360° och från 0° upp till men inte inklusive 22,5°. Exakt 22,5° hör till nordost (NE). Med sexton sektorer omfattar varje sektor 22,5° och den första gränsen medurs från norr ligger vid 11,25°.

## Hur påverkar vindstilla observationer procenttalen?

I exemplet räknas hastigheter under 1 m/s som vindstilla. Den första klassen börjar vid 1 m/s, den andra vid 3 m/s och den tredje vid 6 m/s. Du kan ändra gränsvärdena. En hastighet som ligger exakt på en gräns hör till klassen som börjar där. Om gränsen för vindstilla är noll räknas bara hastigheten noll som vindstilla. Skriv `;0` för en vindstilla observation utan angiven riktning.

Med åtta sektorer visar fem av de 20 observationerna vind från väster. Stapeln åt väster når därför 25 %. Två observationer med vindstilla står för 10 %. Staplarna tillsammans visar resterande 90 %. Ladda ner CSV-filen för att kontrollera antalet observationer per hastighetsklass och frekvensen för varje vindriktning.
