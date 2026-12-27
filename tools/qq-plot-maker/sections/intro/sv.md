## Hur läser jag ett Q-Q-diagram för normalfördelning?

Klistra in en kolumn med mätvärden eller residualer från en modell i stickprov A. Den lodräta axeln visar de sorterade observationerna. Den vågräta axeln visar motsvarande kvantiler i standardnormalfördelningen. Om punkterna ligger nära en rät linje är fördelningens form i stora drag förenlig med en normalfördelning.

I exemplet motsvarar medianen 6 den teoretiska kvantilen 0. Den största observationen, 15, ligger ovanför referenslinjen. Värdet är högre än vad spridningen i mitten antyder. Kontrollera ursprungsuppgiften och leta efter mönster bland närliggande punkter innan du bedömer en observation som avvikande. Ett Q-Q-diagram kan inte ensamt bevisa normalfördelning.

## Hur beräknas normalkvantilerna och referenslinjen?

För observationen med rang i av n sorterade värden är sannolikheten `(i − a) / (n + 1 − 2a)`. Precis som i R-funktionen `ppoints` är a lika med 3/8 vid högst 10 observationer och 1/2 vid större stickprov. Standardnormalfördelningens inversa fördelningsfunktion omvandlar varje sannolikhet till en vågrät koordinat. Andra beräkningssätt kan ge något olika placeringar i fördelningens svansar.

Linjen går genom de punkter som parar ihop den första och tredje teoretiska kvartilen med motsvarande kvartiler i stickprovet. I exemplet är stickprovets kvartiler 4 och 8. De beräknas genom linjär interpolation mellan intilliggande rangpositioner. Upprepade värden finns kvar i stickprovet och kan bilda vågräta trappsteg. När kvartilerna är lika visas ingen linje.

## Hur jämför jag två stickprov av olika storlek?

Använd samma enhet för båda stickproven. A visas på den vågräta axeln och B på den lodräta. Listorna sorteras var för sig. Om de är lika långa bildar de två minsta värdena det första paret, de två näst minsta det andra och så vidare. Annars bestämmer den kortare listan antalet par. I den längre listan görs en linjär interpolation mellan på varandra följande rangpositioner, från minimum vid 0 % till maximum vid 100 %.

I exemplet ligger det andra av sex par vid 20 %. A ger 3,6 och B ger 4. Punkten ligger ovanför `y = x` eftersom B är större där. En ungefärlig parallellförskjutning tyder på en skillnad i läge. En ändrad lutning tyder på en skillnad i spridning. CSV-filen innehåller alla par även när flera punkter överlappar.
