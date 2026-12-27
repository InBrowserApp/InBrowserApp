## Lägg till tidsstämplar i ett GPX-spår

Ett spår ritat i en kartredigerare kan ha positioner utan tider. För att förhandsvisa en tur i en uppspelningsapp, öppna GPX-filen, ange start i UTC och ange medelhastighet eller total varaktighet. Kontrollera uppskattat slut och ladda ner den nya filen. Tidsstämplarna är en simulering och kan inte återskapa en inspelad resa.

Ett spår på 6 km i 12 km/h tar exempelvis 30 minuter. Med start 09:00 UTC får en punkt efter 2 km tiden 09:10 och slutet 09:30. Att ange 30 minuter ger samma tider.

## Hur fördelas tiderna?

Varje punkt får en andel av den förflutna tiden proportionell mot tillryggalagt avstånd. Avståndet följer storcirkelbågen mellan på varandra följande punkter utan hänsyn till höjd. Punkter nära varandra får mindre tidsglapp. Identiska positioner kan dela en tidsstämpel och tider avrundas till millisekunder.

Spår och segment följer filordningen. Ett nytt segment börjar när det föregående slutar utan att avstånd läggs till över avbrottet. Uppskattningen innehåller inga stopp eller hastighetsändringar.

## Vad ändras i filen?

Nedladdningen lägger till eller ersätter tiden på varje spårpunkt (`trkpt`). Höjder, tillägg, rutter och waypoints behålls. Originalet stannar på enheten. Kopian innehåller fortfarande platsdata. Använd [GPX-spårtrimning](../gpx-track-trimmer/) för att ta bort privata avsnitt.

Om spåret redan har korrekta intervall men klockan var fel, använd [GPX-tidsförskjutaren](../gpx-time-shifter/) för att behålla intervallen.
