## Exportera en Chrome NetLog

Öppna `chrome://net-export` i Chrome, välj **Start Logging to Disk** och återskapa nätverksproblemet. Avsluta loggningen för att färdigställa JSON-filen. Öppna filen här eller prova exemplet med ett DNS-fel, en nekad anslutning och ett HTTP-fel. Visaren läser exporten i din webbläsare.

## Hitta DNS-, anslutnings- och förfrågningsfel

Chrome kopplar relaterade händelser till samma källa. Filtrera **Källor** efter **Förfrågningar**, **DNS** eller **Anslutningar** och sök efter en webbadress, värd eller ett felnamn. Aktivera **Endast fel** för att hitta källor med nätverksfel från Chrome eller HTTP-svar med status 4xx eller 5xx. Chromes felnamn hämtas från exporten när de finns tillgängliga.

## Följ händelserna bakom en källa

Öppna en källa för att läsa händelserna i den ordning de registrerades. Tiderna visas i millisekunder från loggens början. Fäll ut **Parametrar** för att granska de registrerade fälten eller följ en relaterad källa när Chrome har registrerat en länk. Visaren tar emot fullständiga NetLog-exporter i JSON-format på upp till 100 MiB. Chromes standardläge för loggning räcker för de flesta DNS- och anslutningskontroller.
