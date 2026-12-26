## Infoga fasta radbrytningar efter antal tecken

Klistra in oformaterad text och välj antal tecken per rad. De **fasta radbrytningarna** följer med när du kopierar texten eller laddar ner UTF-8-filen. På smala skärmar kan du rulla i sidled i förhandsvisningen så att varje synlig rad motsvarar en rad i resultatet.

Prova 72 tecken för brödtexten i ett commitmeddelande i Git, 78 för ett mejl i ren text eller 80 för en README-fil. Det är riktvärden. Verktyget räknar synliga tecken (grafemkluster). En bokstav med accent eller en familjeemoji kan räknas som ett tecken trots flera kodpunkter. Ett brett tecken kan ta upp två kolumner i terminalen.

## Var bryts raderna?

Med en gräns på 9 tecken blir `one two three` två rader med `one two` på den första och `three` på den andra. Raderna bryts helst vid mellanslag eller tabbar. De tas bort i början och slutet av varje rad och flera i följd blir ett mellanslag. Det kan ändra indrag i källkod och förskjuta kolumner i tabeller.

Befintliga radbrytningar behålls som standard. När du klistrar in ett stycke från en PDF kan du först slå ihop raderna. Enstaka radbrytningar ersätts med mellanslag och tomma rader mellan stycken behålls.

Stäng av orddelning för att hålla en lång webbadress eller identifierare på en egen rad. Raden kan då överskrida gränsen. Använd [Ta bort radbrytningar](../remove-line-breaks/) för att ta bort brytningar utan att lägga till nya. Använd [Dela upp text](../text-splitter/) för att skicka ett långt meddelande i flera delar.
