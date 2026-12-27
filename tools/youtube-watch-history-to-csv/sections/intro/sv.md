## Exportera YouTube-visningshistorik till Excel

Välj YouTube och YouTube Music i Google Takeout och inkludera historik. Välj JSON för tidsstämplar som är lättare att sortera. Ladda ner och packa upp arkivet. Välj `watch-history.json` eller `watch-history.html` i historikmappen. Filnamnet kan vara översatt. Använd visningshistorik, inte sökhistorik.

Kontrollera förhandsvisningen och ladda ner CSV-filen. Importera den till Excel som UTF-8 med komma som avgränsare. Ställ in ID- och tidskolumnerna som text för att bevara originalvärdena. För en Excel-arbetsbok, använd [CSV till XLSX](../csv-to-xlsx-converter/).

## Vad representerar varje rad?

Varje post med en igenkänd YouTube-videolänk får en rad i filordning. Om du sett en video tre gånger får du tre rader. Gruppera efter `video_id` för att räkna upprepade visningar eller `channel` för att se vanligaste kanalerna. En historikpost anger inte hur länge du tittade.

- `watched_at` behåller den exporterade tiden. JSON innehåller vanligtvis en UTC-tidsstämpel. HTML kan visa lokalt datum och tidszon.
- `video` behåller den länkade titeln i HTML eller registrerad aktivitetstext i JSON, som kan innehålla ett ord som ”Tittat”. `video_url` bevarar länken.
- `channel` och `channel_url` är tomma när de saknas. Poster utan användbar videolänk, inklusive vissa borttagna videor, hoppas över.

## Innan du delar CSV-filen

Konverteraren körs lokalt och öppnar aldrig länkar. Den sätter en apostrof framför möjliga kalkylbladsformler (`video_id = '-abcdefghij`). Titlar och länkar kan ändå avslöja privata intressen. Granska filen i [CSV-redigeraren](../csv-editor/) före delning.
