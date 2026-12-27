## Så jämför du två .env-filer

Välj lokala filer eller klistra in innehållet i varje panel. Använd `.env.example` som A och filen du vill kontrollera som B. **Bara i A** listar variabler som saknas i B. **Bara i B** visar extra nycklar som du kanske vill dokumentera. Byt plats på filerna för att vända jämförelsen.

Om A till exempel innehåller `PORT=3000` och `LOG_LEVEL=info` medan B innehåller `PORT=8080` och `DEBUG=false`, visar rapporten `LOG_LEVEL` bara i A, `DEBUG` bara i B och `PORT` under olika värden. En tom tilldelning som `TOKEN=` räknas som en definierad variabel.

## Vad räknas som en skillnad?

Namn skiljer mellan stora och små bokstäver. Ordning, kommentarer och likvärdiga citattecken påverkar inte resultatet. Parsern accepterar ett valfritt `export`-prefix och citerade värden över flera rader. Använd bokstäver (A–Z, a–z), siffror (0–9) och understreck i namn som börjar med en bokstav eller ett understreck. Sätt ett värde som innehåller bokstavligt `#` inom citattecken. Om ett namn förekommer två gånger används den sista tilldelningen. Rätta ogiltiga rader i din redigerare och läs in filen igen.

Jämförelsen använder strängar, så `001` skiljer sig från `1`. Referenser som `${HOST}` förblir bokstavliga. Inga skalkommandon körs. Kontrollera reglerna för expansion och escape i din egen inläsare. [.env-omvandlaren](/sv/tools/env-converter/) använder samma parser för JSON och YAML.

## Dela en konfigurationsrapport

Verktyget läser båda indata i webbläsaren. Värden är dolda och utelämnas från den kopierade rapporten. Variabelnamn kan avslöja interna tjänster, så granska rapporten innan du delar den. Rensa indata när du är klar. Använd [textjämförelse](/sv/tools/text-diff/) för radvis granskning av okänsliga filer när kommentarer och formatering spelar roll.
