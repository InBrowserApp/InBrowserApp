## Een back-up van je Android-gespreksgeschiedenis bekijken

Neem in **SMS Backup & Restore** van SyncTech ook je gespreksgeschiedenis op in de back-up. Kopieer het XML-bestand met je oproepen naar dit apparaat en open het hier. Pak een ZIP-bestand eerst uit. Kies een XML-bestand in UTF-8 van maximaal 32 MiB met hoogstens 100000 oproepen. Gebruik [Sms-back-up naar CSV](/nl/tools/sms-backup-to-csv-converter/) voor het aparte bestand met berichten.

## Gemiste oproepen vinden of je totale beltijd bekijken

De nieuwste oproepen staan bovenaan. Zoek op de naam van een contact of op telefoonnummer en kies een oproeptype. Zo kun je bijvoorbeeld alle gemiste oproepen van één nummer bekijken. Geweigerde en geblokkeerde oproepen hebben elk een eigen filter. Bij een afgeschermd nummer kan het nummerveld leeg zijn of in oudere back-ups een negatieve code bevatten.

Het aantal oproepen en de totale duur omvatten alle zoekresultaten, ook dubbele vermeldingen. De duur wordt weergegeven in uren, minuten en seconden. Twee uitgaande oproepen van 90 en 45 seconden duren samen `00:02:15`. De totale beltijd is gebaseerd op de vastgelegde gespreksduur. Je provider kan een andere tijd in rekening brengen. De tijden staan in UTC, waardoor de datum kan afwijken van die op je telefoon.

## Je gespreksgeschiedenis exporteren naar een spreadsheet

Download de gefilterde lijst als CSV-bestand in UTF-8. Elke rij bevat het tijdstip in UTC, de oorspronkelijke Unix-tijd in milliseconden, het telefoonnummer, de contactnaam, het oproeptype met bijbehorende code, de duur in seconden en indien beschikbaar de code voor nummerweergave. Simkaart-ID’s en nagekozen cijfers worden weggelaten. Zie de [uitleg van SyncTech over de XML-velden](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) voor de brongegevens.

Importeer telefoonnummers als tekst om voorloopnullen te behouden. Een apostrof beschermt celwaarden die als formule kunnen worden gelezen, zoals nummers die met een plusteken beginnen. De verwerking gebeurt in deze browser. Houd het gedownloade bestand privé of [scherm kolommen met gevoelige gegevens af](/nl/tools/csv-column-redactor/) voordat je het deelt.
