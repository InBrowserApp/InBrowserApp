## Exportera Android-meddelanden till ett kalkylblad

Välj **meddelande-XML** som skapats av SyncTechs SMS Backup & Restore. Om säkerhetskopian är zippad, packa först upp XML-filen. Samtalsloggar, telefondatabaser och skärmbilder använder andra format. Verktyget läser lokal UTF-8-XML på högst 64 MiB och 100 000 meddelanden.

Kontrollera förhandsvisningen och ladda ner CSV-filen. Importera den som UTF-8 med komma som avgränsare. Ange telefonnummer- och tidsstämpelkolumner som **text** för att behålla inledande nollor, plustecken och långa tal. Du kan också öppna filen i [CSV-redigeraren](/sv/tools/csv-editor/).

## Vad innehåller varje rad?

Konverteraren följer [SyncTechs XML-fältdefinitioner](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Varje SMS eller MMS blir en rad i filordning. Upprepade meddelanden behålls.

- `date_ms` är den ursprungliga tidsstämpeln i millisekunder. Exempelvis blir `1704067200000` till `2024-01-01T00:00:00.000Z` i `date_utc`.
- `kind` skiljer SMS från MMS. `box` använder Androids brevlådekod: 1 för mottaget, 2 för skickat och 3 för utkast. `read` använder 1 för läst och 0 för oläst.
- `address` och `contact_name` kommer från säkerhetskopian. Namn kan saknas. För grupp-MMS används separata kolumner för avsändare och mottagare. Kontaktnamn behöver inte motsvara adresserna positionsvis.

## Varför kan ett MMS sakna text?

Konverteraren sammanfogar ren text med radbrytningar. Ett MMS med enbart foto får ändå en rad med tom meddelandetext. Media och presentationsdata ingår inte. För stora säkerhetskopior kan du skapa en mindre utan media eller välja färre konversationer.

Bearbetningen sker i webbläsaren. En skyddande apostrof läggs till i celler som kan tolkas som kalkylbladsformler. Behåll original-XML för återställning och skydda den nedladdade CSV-filen som originalmeddelandena.
