## Exportera Instagram-meddelanden till CSV

Öppna **Din information och dina behörigheter** i Kontocenter och begär en export till din enhet för önskad Instagram-profil. Välj meddelanden, kontrollera datumintervallet och välj **JSON**. En HTML-nedladdning kan inte konverteras här.

Öppna ZIP-filen eller packa upp den och välj de numrerade filerna för en konversation tillsammans. Leta efter en sökväg som `messages/inbox/alex_123/message_1.json`. Ta med `message_2.json` och senare delar om de finns. Undvik överlappande exporter eftersom dubbletter behålls.

## Vad innehåller varje rad?

Ett meddelande blir en rad. Exempelvis blir `timestamp_ms` med `1704067200000` till `2024-01-01T00:00:00.000Z`. Sortera UTC-kolumnen efter tid. Filtrera på konversation eller källfil för att skilja chattar med samma titel.

Ett foto kan ha ett tomt meddelande och en sökväg i mediekolumnen. Delade länkar och mediasökvägar förblir text. Behåll originalarkivet för själva filerna. Poster utan användbar avsändare eller tidsstämpel räknas separat. Konverteraren kan inte återställa raderade meddelanden.

## Kontrollera förhandsvisningen före delning

Vissa exporter lagrar UTF-8-byte som Latin-1-tecken. Om du ser `cafÃ©` i stället för `café`, aktivera textreparation. Låt den vara av för att behålla originalsträngarna. UTF-8-CSV-filen citerar fält och lägger en apostrof före möjliga kalkylbladsformler.

Konverteringen sker lokalt. Ta bort privata uppgifter med [CSV-kolumnmaskering](../csv-column-redactor/) före delning. För att jämföra konton du följer, använd [Instagram-följarkontrollen](../instagram-followers-checker/).
