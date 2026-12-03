## Extrahera data från en bild av ett diagram

Digitalisera diagrammet när en forskningsartikel visar ett XY-diagram och mätdata saknas. Verktyget uppskattar X- och Y-värdena för de punkter du väljer i ett linje- eller punktdiagram. Använd värdena för att återskapa en figur, jämföra resultat eller kontrollera en modell.

1. Öppna en bild eller skärmbild som visar ett enda diagram med läsbara axeletiketter. Ta en skärmbild där båda axlarna syns om figuren finns i en PDF.
2. Välj en linjär eller logaritmisk skala för varje axel. Markera X1 och X2 på den horisontella axeln och Y1 och Y2 på den vertikala axeln. Skriv sedan in värdet vid respektive skalstreck. Skalstreck som ligger långt ifrån varandra ger bättre noggrannhet.
3. Välj **Registrera punkter**. Klicka i mitten av en punkt eller följ linjen med de mellanrum du behöver. Zooma in där det är tätt mellan punkterna och ta bort felplacerade punkter i tabellen.
4. Välj **Ladda ner CSV**. Filen innehåller kolumnerna `x` och `y`, med punkterna i den ordning du valde dem. Anteckna axlarnas enheter och figurens källa när du använder data vidare.

## Så känner du igen en logaritmisk axel

Om värdena 0, 10, 20 och 30 ligger på jämna avstånd är skalan linjär. Om 1, 10, 100 och 1000 ligger lika långt ifrån varandra är skalan logaritmisk. Skriv in värdet som står vid axeln, till exempel 100, när du kalibrerar. På en logaritmisk axel motsvarar läget halvvägs mellan 10 och 100 ungefär 31,6. Det går att kombinera skalor, till exempel en linjär X-axel och en logaritmisk Y-axel.

## Vad påverkar noggrannheten hos de digitaliserade punkterna?

Använd en skarp bild och sätt kalibreringsmarkeringarna mitt på skalstreck som ligger långt ifrån varandra. Kontrollera kalibreringen genom att välja en korsning mellan rutnätslinjer med kända värden. Ta sedan bort den punkten före exporten. Skapa en egen CSV-fil för varje dataserie om linjer eller punkter överlappar varandra. Värdena är uppskattningar utifrån vad som syns i figuren. Bildens upplösning, linjernas tjocklek och var du klickar avgör hur nära uppskattningarna ligger de ursprungliga mätvärdena.
