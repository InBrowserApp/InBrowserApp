## Welke Discord-berichten kan ik exporteren?

Je [Discord-gegevenspakket](https://support.discord.com/hc/nl/articles/360004957991) bevat berichten die **je zelf hebt verzonden** in privégesprekken, groepschats en serverkanalen. Vraag ze aan via Gebruikersinstellingen → Data en privacy. Antwoorden van anderen en berichten die je hebt verwijderd ontbreken, dus je kunt het volledige gesprek niet reconstrueren.

## Kanalen samenvoegen of één kanaal exporteren

Open het ZIP-bestand om de kanaalmappen samen te voegen. Alleen de JSON-bestanden met berichten worden gelezen. Pak voor één kanaal het bijbehorende bestand `messages.json` uit en open dat apart. Oudere pakketten met `messages.csv` bevatten al CSV-bestanden en worden niet verwerkt.

Limieten: 512 MiB per ZIP of totaal, 32 MiB per berichtenbestand en 500.000 berichten.

Elke rij bevat de oorspronkelijke tijdstempel, het bericht-ID, de tekst en links naar bijlagen. Voor een bericht in `Messages/c123456789012345678/messages.json` staat `123456789012345678` in de kolom `channel_id`. Een los JSON-bestand mist de mapnaam, dus die kolom blijft leeg. De links kunnen verlopen. Het CSV-bestand neemt ze op zonder de bijlagen te downloaden.

## Lange ID’s behouden in Excel

Kies **Gegevens → Van tekst/CSV** en stel beide ID-kolommen vóór het laden in op **Tekst**. Als je de CSV rechtstreeks opent, kan Excel ID’s van meer dan 15 cijfers afronden. Het UTF-8-bestand gebruikt komma’s als scheidingstekens en aanhalingstekens om regeleinden binnen berichten te behouden. Een apostrof vooraan beschermt cellen die als formule kunnen worden gelezen.

Filter op kanaal in de [CSV-editor](../csv-editor/). Controleer de tekst op privégegevens en [verwijder gevoelige kolommen](../csv-column-redactor/) zoals de links naar bijlagen voordat je een fragment deelt.
