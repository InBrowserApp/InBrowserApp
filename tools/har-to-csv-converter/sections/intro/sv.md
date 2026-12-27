## Öppna en HAR-fil i Excel eller Google Sheets

Öppna nätverkspanelen i webbläsarens utvecklarverktyg. Läs in sidan på nytt eller upprepa åtgärden du vill mäta och exportera inspelningen som en HAR-fil. Använd export utan känsliga uppgifter när den finns. Släpp filen här, kontrollera förhandsvisningen och ladda ner CSV-filen i UTF-8. Välj komma som avgränsare när du importerar till ett kalkylblad.

En HAR-fil (HTTP Archive) lagrar nätverksbegäranden som nästlad JSON. Varje objekt i `log.entries` blir en CSV-rad i ursprunglig ordning. Upprepade begäranden och omdirigeringar hålls åtskilda. Gränserna är 20 MiB och 20000 begäranden.

## Hitta långsamma eller stora begäranden

Sortera `duration_ms` i fallande ordning för att hitta de långsammaste begärandena. Jämför datatrafiken genom att summera de tillgängliga värdena i `transfer_bytes` per `host`. Om en begäran till exempel tog 850 ms och `wait_ms` var 700 gick största delen av tiden åt till att vänta på att svaret skulle börja.

- **Tider**. Faskolumnerna använder millisekunder. TLS-tiden i `ssl_ms` ingår i `connect_ms`. Om båda adderas räknas den två gånger. Begäranden kan överlappa, så summan av deras varaktigheter kan överskatta sidans laddningstid.
- **Storlek**. `body_bytes` mäter den inspelade svarskroppen och `content_bytes` dess avkodade storlek. `transfer_bytes` finns när webbläsaren har registrerat `_transferSize`. Saknade mätningar och negativa platshållare lämnas tomma. Noll förblir noll.
- **Status**. Status 0 betyder att ingen HTTP-svarsstatus registrerades. Använd [HAR-nätverksanalysator](../har-analyzer/) för att undersöka en begäran i vattenfallsdiagrammet.

## Vad CSV-filen utelämnar

Exporten utelämnar headers, kakor, begärans- och svarskroppar, URL-inloggningsuppgifter, frågesträngar och fragment. Värd och sökväg fylls bara i för giltiga URL-adresser med HTTP eller HTTPS. Sökvägar kan fortfarande innehålla namn eller kontoidentifierare. Granska CSV-filen innan du delar den. En inledande apostrof skyddar text som ett kalkylprogram kan tolka som en formel.

Använd [Rensa HAR-filer](../har-sanitizer/) för att dela en inspelning i HAR-format. Använd [Jämför HAR-filer](../har-compare/) för att jämföra två sidladdningar.
