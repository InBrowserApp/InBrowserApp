## Bygg och testa en digital logikkrets

Med den här simulatorn bygger du en kombinatorisk krets av ingångsbrytare, logikgrindar och utgångsindikatorer. Simulatorn körs i webbläsaren och visar resultatet så snart du ändrar en ingång eller en ledning.

1. Öppna ett exempel eller välj **Tom krets**. Välj en komponent för att lägga till en ingångsbrytare, en utgångsindikator eller en logikgrind.
2. Välj en utgång på höger sida av en komponent och sedan en ingång på vänster sida av en annan komponent. En utgång kan mata flera ingångar. Kopplar du en ny källa till en redan ansluten ingång ersätts den tidigare ledningen.
3. Växla ingångarna mellan `0` och `1`. Värdena på kopplingsytan uppdateras direkt. Ta bort en ledning genom att välja den anslutna ingången och sedan **Koppla bort**. Med **Ångra** återställer du en tidigare placering eller koppling.

## Testa en halvadderare och en heladderare

En halvadderare adderar två bitar, `A` och `B`. En XOR-grind ger summabiten `S` och en AND-grind ger överföringsbiten `C`. I exemplet som visas från början är `A = 0` och `B = 1`, vilket ger `S = 1` och `C = 0`. Sätt båda ingångarna till `1` för att få det binära resultatet `10`. Summabiten blir `0` och överföringsbiten blir `1`.

En heladderare tar med en tredje ingång, den inkommande överföringsbiten `Cin`. Välj **Heladderare** för att se hur två XOR-grindar, två AND-grindar och en OR-grind kombinerar de tre ingångarna till `S` och `Cout`. Om du sätter alla tre ingångarna till `1` blir både summabiten och den utgående överföringsbiten `1`.

## Vad betyder grindarna och signalerna?

- **AND** ger `1` när båda ingångarna är höga. **OR** ger `1` när minst en ingång är hög.
- **XOR** ger `1` när ingångarna har olika värden. **XNOR** ger `1` när de har samma värde.
- **NOT** inverterar värdet på sin enda ingång. **NAND** inverterar AND och **NOR** inverterar OR.

Ett streck (`–`) betyder att signalen är okänd. Leta efter en oansluten ingång tidigare i kretsen. Vissa grindar kan bestämma utgångsvärdet med en enda ingång, till exempel AND med en ingång som är `0`. Simulatorn beräknar kombinatorisk logik och sprider signaländringar direkt. Återkoppling blockeras eftersom resultatet kan bero på ett tidigare tillstånd.
