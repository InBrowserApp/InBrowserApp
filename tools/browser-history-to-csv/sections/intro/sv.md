## Exportera webbhistorik till CSV

Använd en kopia av din egen webbläsarprofil på datorn. Hitta först profilmappen och avsluta webbläsaren helt innan du kopierar databasen. Annars kan senaste besök ligga kvar i en separat write-ahead-logg. Öppna verktyget igen och välj kopian.

- **Chrome eller Edge** — Hitta Profile Path på `chrome://version` eller `edge://version`. Kopiera filen `History` utan filändelse från mappen.
- **Firefox** — Öppna `about:support` och hitta profilmappen. Kopiera `places.sqlite`. Endast besök exporteras, inte bokmärken.

För Google Takeout JSON, använd [Konvertera Chrome-historik till CSV](../chrome-history-to-csv-converter/). För bokmärken exporterade som HTML, använd [Bokmärken till CSV](../bookmarks-to-csv-converter/).

## Vad motsvarar en rad?

Varje registrerat besök får en rad, nyaste först. Två besök på samma sida ger två rader. Titeln kommer från sidposten och kan ha ändrats sedan besöket. Ett besök visar när sidan öppnades, inte hur länge du var där.

Konverteraren tar hänsyn till Chromium och Firefox olika startdatum. `visited_utc` kan till exempel vara `2024-01-01T00:00:00.123456Z`. Importera kolumnen som text i Excel för att behålla alla sex decimaler. Gruppera efter `hostname` för att räkna besök per värd.

## Innan du delar CSV-filen

Databasen stannar i webbläsaren. CSV-filen innehåller fullständiga adresser som kan innehålla sökord, privata länkar eller kontouppgifter. Granska `url` och `title` i [CSV-redigeraren](../csv-editor/) före delning. Text som kan tolkas som en kalkylbladsformel får en apostrof först.
