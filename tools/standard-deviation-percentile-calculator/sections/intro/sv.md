## Beräkna standardavvikelse och percentiler

Klistra in en lista med observationer i **Datamaterial**. Använd ett värde per rad när du kopierar en kolumn från ett kalkylblad för att behålla tusentalsavgränsarna. Skilj värden utan tusentalsavgränsare åt med mellanslag eller semikolon. Behåll minustecknet för negativa värden. Välj **Stickprov** eller **Population** och ange sedan en percentil mellan 0 och 100.

Ange till exempel de fem värdena `2`, `4`, `6`, `8` och `10`. Medelvärdet och medianen är båda `6`. Stickprovsvariansen är `10` och stickprovets standardavvikelse är ungefär `3,1623`. Om du väljer **Population** blir variansen `8` och standardavvikelsen ungefär `2,8284`. Den 90:e percentilen är `9,2` i båda fallen.

## Standardavvikelse för stickprov och population

Standardavvikelsen mäter spridningen runt medelvärdet i samma enhet som de ursprungliga värdena. Variansen är standardavvikelsen i kvadrat. För att få populationsvariansen delar du summan av de kvadrerade avvikelserna med antalet värden `n`. Dela med `n − 1` om du skattar populationsvariansen med ett stickprov. Standardavvikelsen är kvadratroten ur variansen. En population med bara en observation har standardavvikelsen noll. Ett stickprov behöver minst två observationer för att standardavvikelsen ska kunna beräknas.

## Så beräknas percentilen

Kalkylatorn sorterar värdena och beräknar positionen `(n − 1) × p/100`, där den första positionen är 0 och `p` är den valda percentilen. Om positionen hamnar mellan två värden använder kalkylatorn linjär interpolation. I exemplet ligger den 90:e percentilen på position `3,6`, som är 60 % av vägen från `8` till `10`. Det ger `9,2`. Det minsta värdet, medianen och det största värdet motsvarar den 0:e, 50:e respektive 100:e percentilen. Andra metoder kan ge andra percentilvärden, särskilt i små datamaterial.
