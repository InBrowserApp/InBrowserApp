## Hämta din lyssningshistorik från Spotify

Öppna sekretessinställningarna på ditt Spotify-konto och begär en nedladdning av dina data. Kontodata innehåller aktuell streaminghistorik. Välj utökad streaminghistorik för äldre år. När nedladdningen är klar öppnar du ZIP-filen här eller väljer musikens JSON-filer tillsammans. Vanliga filnamn är `StreamingHistory_music_0.json` och `Streaming_History_Audio_2023-2024_0.json`.

Använd en export i taget. Överlappande nedladdningar kan räkna samma uppspelning två gånger. Filerna kan innehålla IP-adresser och enhetsinformation. Verktyget läser dem i webbläsaren utan att ansluta till ditt konto.

## Utforska ditt lyssnande år för år

Välj ett år för att se månadssummor och upp till tio artister och tio låtar sorterade efter lyssningstid. Välj alla år för att jämföra årssummor. Kopiera en sammanfattning av den valda perioden för att spara den utanför webbläsaren.

Tiden kommer från `msPlayed` eller `ms_played`. Att spela en låt i 90 sekunder och senare i 30 sekunder ger två uppspelningar och två minuter. Låtar grupperas efter artist och titel, så inspelningar med samma artistangivelse och titel delar en post.

## Varför summorna kan skilja sig från Spotify Wrapped

Varje uppspelning med positiv längd räknas, även en låt du hoppade över efter några sekunder. Hela längden tilldelas månaden då uppspelningen slutade i UTC. En låt som slutar strax efter midnatt den 1 januari UTC räknas till det nya året. Wrapped kan använda en annan period och andra räkneregler.

Rapporten utesluter poddavsnitt, ljudböcker och poster utan giltigt datum, positiv längd, artist eller titel. För ett kalkylblad med en rad per post kan du öppna en historikfil i [JSON till CSV-konverteraren](../json-to-csv-converter/). Använd [M3U till CSV-konverteraren](../m3u-to-csv-converter/) för att granska en sparad spellista.
