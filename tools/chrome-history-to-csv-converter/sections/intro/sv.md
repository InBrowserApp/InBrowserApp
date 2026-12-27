## Exportera Chrome-historik till CSV

Välj Chrome och inkludera historik i Google Takeout. Ladda ner och packa upp arkivet och välj historikens JSON-fil i Chrome-mappen. Den heter ofta `History.json`, men konverteraren söker efter arrayen `Browser History`, så filnamnet kan variera. Den kan inte läsa ZIP, en Chrome-profildatabas eller en export från Google Min aktivitet.

Kontrollera förhandsvisningen och ladda ner CSV-filen. Varje besök blir en rad i ursprunglig ordning. Upprepade besök hålls separata. I Excel eller ett annat kalkylblad kan du gruppera efter `hostname` för att räkna besök eller sortera efter `visited_utc` för en tidslinje. Besök mäter inte tiden på sidan.

## Vad betyder kolumnerna?

- `visited_utc` konverterar `time_usec` från mikrosekunder sedan Unix-epoken. Exempelvis blir `1704067200123456` till `2024-01-01T00:00:00.123456Z`. Importera båda kolumnerna som text för att behålla alla siffror i Excel.
- `hostname` behåller underdomäner. För `https://docs.example.org/guide` är värdet `docs.example.org`. Adresser utan identifierbar värd lämnas tomma och räknas inte som unika värdnamn.
- `title` och `url` identifierar sidan. `page_transition` beskriver hur Chrome registrerade besöket, exempelvis `LINK` eller `TYPED`. Saknade titlar och övergångar lämnas tomma.

## Är webbhistoriken privat?

Bearbetningen sker lokalt. Konverteraren hämtar aldrig sidor eller favikoner och utelämnar klient-ID:n. UTF-8-CSV använder kommatecken och lägger en apostrof före text som kan likna en formel. Kontrollera fullständiga URL:er och titlar före delning; de kan innehålla sökord, privata dokumentlänkar eller kontouppgifter.

För sparade favoriter, använd [Bokmärken till CSV](/sv/tools/bookmarks-to-csv-converter/). För att filtrera rader före delning, öppna resultatet i [CSV-redigeraren](/sv/tools/csv-editor/).
