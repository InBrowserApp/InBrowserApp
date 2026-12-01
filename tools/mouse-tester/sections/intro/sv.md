## Så testar du musknappar och dubbelklick

Flytta pekaren till testområdet. Tryck ned och släpp vänster, höger och mittersta knappen och prova sedan sidoknapparna Bakåt och Framåt om musen har sådana. Varje knapp lyser medan den hålls nedtryckt och registrerar en tryckning när den trycks ned. Dubbelklicka med den primära knappen för att kontrollera om webbläsaren känner igen två tryckningar som ett dubbelklick.

## Så testar du mushjulet

Rulla uppåt och nedåt i testområdet. Använd ett lutbart mushjul eller en tvåfingersgest på en styrplatta för att testa horisontell rullning. Den senaste rullningen visar båda axlarna och den enhet som webbläsaren rapporterar. Det kan vara pixlar, rader eller sidor beroende på enhet och inställningar.

## Så kontrollerar du dragning och pekarrörelse

Flytta pekaren i en cirkel eller rita en långsam linje för att granska det senaste pekarspåret. Håll en musknapp nedtryckt, flytta pekaren och släpp sedan knappen för att testa dragning. Avståndet visar hur långt pekaren flyttades från startpunkten under dragningen, i CSS-pixlar. Använd **Återställ** för att rensa spåret och räknarna inför en ny jämförelse.

## Uppskatta musens rapporteringsfrekvens

Välj **Starta frekvenstest** och rör musen utan avbrott på testytan i ungefär tre sekunder. Resultatet visar den observerade uppdateringsfrekvensen i hertz (Hz), alltså uppdateringar per sekund. Längre pauser mellan rörelser räknas bort. **Återställ** rensar frekvensen tillsammans med de andra mätningarna.

Testet använder råa pekaruppdateringar när det går och annars händelser för pekarrörelse. När webbläsaren tillhandahåller enskilda mätpunkter i sammanslagna händelser räknar testet dem var för sig. Mätningen gäller uppdateringar som når den här sidan. Webbläsarens sammanslagning av händelser, operativsystemets schemaläggning och skärmens uppdateringsfrekvens kan påverka resultatet.

## Varför registreras inte en knapp?

Musens programvara, hjälpmedelsinställningar, operativsystemet eller webbläsaren kan ändra eller reservera vissa knappar. Ett dubbelklick beror på systemets inställda klickintervall. Testet visar de händelser som når sidan, så jämför också resultaten med en annan mus eller webbläsare om en knapp beter sig oväntat. Du kan kontrollera andra inmatningsenheter med [Tangentbordstestaren](../keyboard-tester/) och [Handkontrollstestaren](../gamepad-tester/).
