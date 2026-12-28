## Hur exporterar jag en Telegram-chatt till CSV?

Öppna konversationen i Telegram Desktop, använd menyn med tre punkter och välj **Exportera chatthistorik**. Välj JSON som format. Du kan välja bort media om du bara behöver meddelandetexten. När exporten är klar öppnar du `result.json` här.

Om kontoexporten innehåller flera konversationer i `chats.list` väljer du en chatt. Förhandsgranskningen och nedladdningen innehåller bara den konversationen. Öppna UTF-8-filen i [CSV-redigeraren](/sv/tools/csv-editor/) eller [konvertera CSV till Excel](/sv/tools/csv-to-xlsx-converter/).

## Vad innehåller varje rad?

Ett meddelande kan innehålla vanlig text och formaterade delar. Exempelvis blir `["Meet at ", {"type":"bold","text":"10"}]` till `Meet at 10` i en enda cell. CSV-filen behåller radbrytningar och synlig länktext. Formatering utelämnas och länkade filer laddas aldrig ner.

Varje rad innehåller chatt- och meddelande-ID, ursprungligt datum, avsändare, meddelandetext och eventuellt svars-ID eller mediesökväg. För systemhändelser registreras aktör och åtgärd. Ett foto utan bildtext kan ha en sökväg men ingen text. Datum behålls som de exporterats utan tidszonskonvertering.

## Varför hoppas vissa poster över?

Poster utan meddelande-ID eller datum, eller med en okänd meddelandetyp, hoppas över. Kontots adressbok ingår inte i kalkylbladet, men namn, ID och sökvägar kan ändå identifiera personer. [Maskera känsliga kolumner](/sv/tools/csv-column-redactor/) innan du delar filen. Värden som kan köras som kalkylbladsformler får en inledande apostrof.
