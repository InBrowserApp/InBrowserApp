## Samla Slack-kanaler i ett kalkylark

Öppna en Slack-arbetsyteexport i ZIP för att samla dagliga JSON-filer som `general/2024-01-01.json`. Mappen identifierar konversationen. En direktmeddelandemapp kan visa ett ID. Endast konversationer i exporten är tillgängliga.

Du kan också välja dagliga JSON-filer tillsammans. Ta med `users.json` eller `org_users.json` från samma arbetsyta för avsändarnamn. Utan mapp använder kanalkolumnen meddelandets kanal-ID om det finns, annars är den tom. Kontrollera avsändar-ID om ingen profil matchar.

## Hitta svar i en tråd

Varje rad motsvarar ett meddelande. Filtrera på kanal och jämför ett svars `thread_ts` med föräldrameddelandets `ts`. Ett svar med `thread_ts` lika med `1704067200.000100` hör exempelvis till meddelandet med den tidsstämpeln i samma kanal. Importera båda kolumnerna som text i Excel för att behålla alla siffror. Den läsbara tidskolumnen använder UTC.

CSV-filen behåller exporterad text inklusive Slack-omnämningskoder och filnamn när de finns. Bottinlägg och fildelningar ingår. Administrativa händelser, redigerings- och raderingsposter, undertyper som inte stöds och felaktiga poster räknas som utelämnade. Rika layouter och reaktioner återskapas inte. Rader följer filordning. Överlappande filer kan upprepa meddelanden.

## Innan du delar CSV-filen

Konverteringen sker lokalt. Länkar och bilagor öppnas inte. UTF-8-CSV-filen lägger en apostrof före möjliga kalkylbladsformler. Kontrollera meddelandetext efter privata uppgifter och ta bort identifierare med [CSV-kolumnmaskering](../csv-column-redactor/). För andra JSON-strukturer, prova [JSON till CSV](../json-to-csv-converter/).
