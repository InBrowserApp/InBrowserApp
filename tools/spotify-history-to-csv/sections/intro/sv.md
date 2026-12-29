## Exportera Spotifys lyssningshistorik till Excel

Begär dina data i sekretessinställningarna för ditt Spotify-konto. Kontodata innehåller den senaste strömningshistoriken. För äldre uppspelningar kan du begära utökad strömningshistorik. Öppna den nedladdade ZIP-filen här eller välj JSON-filerna med historik tillsammans. Leta efter namn som `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` och `Streaming_History_Audio_2023-2024_0.json`.

Ladda ner CSV-filen och öppna den i Excel eller Google Sheets. Om allt visas i en kolumn, importera filen som UTF-8 med komma som avgränsare. Varje uppspelning får en egen rad, även upprepningar och uppspelningar på noll millisekunder. Använd en export åt gången för att undvika dubbelräkning av överlappande nedladdningar.

## Vad betyder en rad?

Tidsstämpeln visar när uppspelningen avslutades i UTC. Standardexporten anger tiden på minuten. Lyssningstiden visar hur länge du faktiskt lyssnade, oavsett låtens längd. Till exempel är `90000` millisekunder 90 sekunder. Välj bara `track` i kolumnen `type` för att utesluta poddar när du jämför artister. Gruppera efter `artist_or_show` i en pivottabell, summera `ms_played` och dela med `3600000` för att få timmar.

## Tomma fält och integritet

Cellen lämnas tom om uppgiften saknas eller har fel format. Poster utan giltig sluttid eller ett icke-negativt heltal millisekunder hoppas över. CSV-filen utelämnar fält för konto, IP-adress, enhet och plats. Den visar ändå lyssningsvanor, så granska den innan du delar den. En apostrof skyddar text som ett kalkylblad kan tolka som en formel.

För rankningar och månadssummor, använd [Spotify lyssningsstatistik](../spotify-listening-stats/). För att spara en Excel-arbetsbok, använd [CSV / TSV till XLSX-konverterare](../csv-to-xlsx-converter/).
