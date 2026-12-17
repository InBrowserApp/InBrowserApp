## Skapa ett lådagram från en lista med tal

Klistra in en kolumn från ett kalkylblad eller skriv in tal med mellanslag, semikolon eller radbrytningar mellan talen. Använd decimalkomma på den svenska sidan och utelämna tusentalsavgränsare. Diagrammet uppdateras medan du skriver. Ladda ner det som SVG för att behålla skärpan när du ändrar storlek eller kopiera statistiken till en rapport.

Prova `1 2 3 4 5 6 7 8 20`. Det minsta värdet är 1, den undre kvartilen 3, medianen 5, den övre kvartilen 7 och det största värdet 20. De fem värdena sammanfattar fördelningen.

## Så läser du av lådan, spröten och utliggarna

Lådan sträcker sig från Q1 till Q3 och visar den mittersta hälften av de sorterade värdena. Lådans bredd är kvartilavståndet `IQR = Q3 − Q1`. Medianen delar den sorterade serien i två halvor. Om kvartilerna sammanfaller blir lådan ett streck.

Spröten slutar vid det minsta och största observerade värdet inom gränserna `Q1 − 1.5 × IQR` och `Q3 + 1.5 × IQR`. Värden på gränserna räknas med. I exemplet är kvartilavståndet 4. Med faktorn 1,5 blir gränserna −3 och 13. Spröten slutar vid 1 och 8. Värdet 20 är en utliggare och samtidigt det största värdet.

Utliggare med samma värde delar en cirkel men räknas var för sig. En utliggare kan vara en riktig observation. Kontrollera källan innan du tar bort den.

## Varför kan kvartilerna skilja sig åt?

Verktyget sorterar talen och använder linjär interpolering vid positionen `(n − 1) × p`. Den första positionen är 0 och `p` är 0,25, 0,5 eller 0,75. För `1 2 3 4` blir Q1 lika med 1,75. Det motsvarar metoden i Excel-funktionen QUARTILE.INC. Om du beräknar medianen för varje halva för sig kan du få andra kvartiler, särskilt i små stickprov.
