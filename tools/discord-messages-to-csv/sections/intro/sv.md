## Exportera Discord-meddelanden till ett kalkylblad

Begär dina data under **data och integritet** i Discord och inkludera meddelanden. Ladda ner ZIP-filen från Discords mejl. [Discords guide](https://support.discord.com/hc/sv/articles/360004957991) förklarar begäran och mapparna. Välj ZIP-filen eller öppna en kanals `messages.json`. Kontrollera förhandsvisningen och ladda ner CSV i UTF-8. Filerna läses i webbläsaren; konverteraren loggar inte in på Discord och öppnar inte bilagelänkar.

## Innehållet i varje CSV-rad

Paketet innehåller dina skickade meddelanden i servrar, grupper och direktmeddelanden, men inte raderade meddelanden eller andras svar. Tidsstämplar, text och radbrytningar bevaras; bilagelänkar kan upphöra att gälla. `Messages/c123456789012345678/messages.json` ger kanal-ID `123456789012345678`; en fristående JSON-fil ger ett tomt fält. Importera båda ID-kolumnerna som **text** i Excel eller Google Sheets för att undvika avrundning. En apostrof skyddar celler som börjar med formeltecken.

## Gränser och integritet

Använd aktuellt JSON-format; äldre paket med enbart CSV-transkript stöds inte. Gränser: 512 MiB per ZIP eller totalt, 32 MiB per meddelandefil och 500 000 meddelanden. CSV-filen kan innehålla privata samtal och länkar. Granska den i [CSV-redigeraren](../csv-editor/) eller [maskera kolumner](../csv-column-redactor/) före delning.
