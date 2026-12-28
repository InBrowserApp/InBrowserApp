## Hoe exporteer ik een Telegram-chat naar CSV?

Open het gesprek in Telegram Desktop, klik op het menu met de drie puntjes en kies **Chatgeschiedenis exporteren**. Selecteer JSON als formaat. Je kunt media uitschakelen als je alleen de berichttekst nodig hebt. Open na de export hier `result.json`.

Bevat je accountexport meerdere gesprekken in `chats.list`, kies dan een chat. De preview en download bevatten alleen dat gesprek. Open het UTF-8-bestand in de [CSV-editor](/nl/tools/csv-editor/) of [converteer CSV naar Excel](/nl/tools/csv-to-xlsx-converter/).

## Wat bevat elke rij?

Een bericht kan gewone tekst en opgemaakte fragmenten bevatten. Zo wordt `["Meet at ", {"type":"bold","text":"10"}]` in één cel `Meet at 10`. De CSV behoudt regeleinden en zichtbare linktekst. Opmaak wordt weggelaten en gekoppelde bestanden worden nooit gedownload.

Elke rij bevat de chat- en bericht-ID, de oorspronkelijke datum, afzender en berichttekst en eventuele antwoord-ID of mediapad. Bij servicegebeurtenissen worden de actor en actie vastgelegd. Een foto zonder bijschrift kan een pad maar geen tekst hebben. Datums blijven zoals geëxporteerd, zonder tijdzoneconversie.

## Waarom worden sommige records overgeslagen?

Items zonder bericht-ID of datum, of met een onbekend berichttype, worden overgeslagen. Het adresboek van het account staat niet in de spreadsheet, maar namen, ID's en bestandspaden kunnen personen nog steeds identificeren. [Scherm gevoelige kolommen af](/nl/tools/csv-column-redactor/) voordat je het bestand deelt. Waarden die als spreadsheetformule kunnen worden uitgevoerd krijgen een apostrof vooraan.
