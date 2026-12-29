## Vilka Discord-meddelanden kan jag exportera?

Ditt [Discord-datapaket](https://support.discord.com/hc/sv/articles/360004957991) innehåller meddelanden som **du själv har skickat** i direktmeddelanden, gruppchattar och serverkanaler. Begär dem under Användarinställningar → Data och integritet. Andras svar och meddelanden som du har raderat saknas, så hela konversationen går inte att återskapa.

## Slå ihop kanaler eller exportera en enda

Öppna ZIP-filen för att slå ihop kanalmapparna. Bara JSON-filer med meddelanden läses. För en enskild kanal packar du upp `messages.json` i kanalmappen och öppnar filen separat. Äldre paket med `messages.csv` innehåller redan CSV-filer och behandlas inte.

Gränser: 512 MiB per ZIP eller totalt, 32 MiB per meddelandefil och 500 000 meddelanden.

Varje rad behåller den ursprungliga tidsstämpeln, meddelandets ID, texten och länkarna till bilagor. För ett meddelande i `Messages/c123456789012345678/messages.json` får kolumnen `channel_id` värdet `123456789012345678`. En fristående JSON-fil saknar mappnamn, så kolumnen blir tom. Länkarna kan upphöra att gälla. De sparas i CSV-filen utan att bilagorna hämtas.

## Behåll långa ID:n i Excel

Välj **Data → Från text/CSV** och ange **Text** för båda ID-kolumnerna före inläsningen. Om du öppnar CSV-filen direkt kan Excel avrunda ID:n med fler än 15 siffror. UTF-8-filen använder kommatecken som avgränsare och citattecken för att bevara radbrytningar. En inledande apostrof skyddar celler som kan tolkas som formler.

Filtrera efter kanal i [CSV-redigeraren](../csv-editor/). Kontrollera att texten inte innehåller privata uppgifter och [ta bort känsliga kolumner](../csv-column-redactor/) som länkar till bilagor innan du delar ett utdrag.
