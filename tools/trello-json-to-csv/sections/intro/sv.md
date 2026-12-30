## Exportera en Trello-tavla till CSV

Öppna tavlans meny i Trello, välj **Skriv ut, exportera och dela** och exportera JSON. Spara filen och öppna den här. Kontrollera förhandsvisningen och ladda ner CSV. Om du har en Workspace-ZIP, packa först upp JSON-filen för en tavla.

[Trellos exportguide](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) förklarar att tavlans medlemmar kan exportera JSON. Trellos inbyggda CSV-export kräver en Premium-arbetsyta. Konverteraren läser filen lokalt utan att ansluta till ditt konto.

## Vad varje rad innehåller

Varje rad motsvarar ett kort i filordning. Ett kort i listan Review tilldelat Ana och Sam blir exempelvis en rad. Medlemsnamnen delar en cell, åtskilda med semikolon. Listor och medlemmar matchas med ID. Ett omatchat ID förblir synligt. Namnlösa etiketter använder sin färg när den finns.

CSV-filen använder engelska kolumnrubriker. Den innehåller beskrivningar, kort-ID:n, länkar, start- och förfallodatum, slutförandestatus och senaste aktivitet. Datum behåller sin ursprungliga tidszon. Arkiverade kort ingår. Filtrera `Card archived` och `List archived` separat för att utesluta arkiverade kort och kort i arkiverade listor.

## Innan du delar kalkylarket

Kort utan användbart namn hoppas över. Kommentarer, bilagor, anpassade fält och checklistpunkter utelämnas. CSV är för rapportering och kan inte återställa tavlan. Text som kan tolkas som en kalkylbladsformel får en apostrof först.

Granska privata beskrivningar och medlemsnamn i [CSV-redigeraren](../csv-editor/) eller [ta bort känsliga kolumner](../csv-column-redactor/) före delning. För en Excel-arbetsbok, [konvertera CSV till XLSX](../csv-to-xlsx-converter/).
