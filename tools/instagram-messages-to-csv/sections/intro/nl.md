## Instagram-berichten naar CSV exporteren

Open in Accountcentrum **Je gegevens en machtigingen** en vraag een export naar je apparaat aan voor het gewenste Instagram-profiel. Selecteer berichten, controleer het datumbereik en kies **JSON**. Een HTML-download kan hier niet worden geconverteerd.

Open de ZIP of pak deze uit en selecteer de genummerde bestanden van één gesprek samen. Zoek een pad zoals `messages/inbox/alex_123/message_1.json`. Neem `message_2.json` en latere delen mee als die er zijn. Vermijd overlappende exports omdat dubbele berichten behouden blijven.

## Wat bevat elke rij?

Eén bericht wordt één rij. Bijvoorbeeld `timestamp_ms` met `1704067200000` wordt `2024-01-01T00:00:00.000Z`. Sorteer de UTC-kolom op tijd. Filter op gesprek of bronbestand om chats met dezelfde titel te scheiden.

Een foto kan een leeg bericht en een pad in de mediakolom hebben. Gedeelde links en mediapaden blijven tekst. Bewaar het oorspronkelijke archief voor de bestanden zelf. Records zonder bruikbare afzender of tijdstempel worden apart geteld. De converter kan verwijderde berichten niet herstellen.

## Controleer het voorbeeld voordat je deelt

Sommige exports slaan UTF-8-bytes op als Latin-1-tekens. Zie je `cafÃ©` in plaats van `café`, schakel dan tekstherstel in. Laat het uit om de oorspronkelijke tekenreeksen te behouden. De UTF-8-CSV zet velden tussen aanhalingstekens en plaatst een apostrof vóór mogelijke spreadsheetformules.

De conversie gebeurt lokaal. Verwijder privégegevens met de [CSV-kolomredacteur](../csv-column-redactor/) voordat je deelt. Gebruik de [Instagram-volgersvergelijker](../instagram-followers-checker/) om gevolgde accounts te vergelijken.
