## Sammenlign referansefarger med målte Lab-verdier

Bruk denne Delta E 2000-kalkulatoren til å kontrollere flere fargemålinger på én gang, for eksempel for prøvetrykk, emballasjeprøver eller produksjonsserier. Åpne en CSV-fil eller lim inn rader fra et regneark. Hver rad kobler en referansefarge til én målt prøve. Begge settene med CIELAB-verdier må komme fra samme måleforhold, blant annet samme lyskilde og standardobservatør.

Velg **Prøv et eksempel** for å se formatet. Kolonnene `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` og `measured_b` må være med. Du kan legge inn et navn eller en ID i `sample`. Kolonnene kan stå i valgfri rekkefølge.

## Sjekk prøvene mot toleransen

CIEDE2000 uttrykker forskjeller i lyshet, kroma og fargetone som én fargeforskjell, ΔE00. Null betyr at de oppgitte Lab-koordinatene er like. Bruk toleransen som er avtalt for oppdraget. Det blå paret i eksemplet har en ΔE00 på 2,0425. Prøven må sjekkes hvis toleransen er 2, men er innenfor ved 2,1. Sammenligningen bruker resultatet uten avrunding. Et resultat lik grenseverdien er innenfor toleransen.

Velg **Vis rader som bør sjekkes** for å finne prøver over toleransegrensen og rader der verdiene må rettes. Hvis en rad mangler Lab-koordinater eller koordinatene ikke kan leses, beregnes det ingen fargeforskjell for raden.

## Last ned en rapport om fargeforskjeller

CSV-filen inneholder alle prøvene, begge settene med Lab-verdier, toleransen, ΔE00-resultatet og statusen. Filteret styrer hvilke rader som vises på skjermen. CSV-filen du laster ned, inneholder alltid alle prøvene i serien. Du kan dele filen med en leverandør eller ta vare på den sammen med måledataene. Behandlingen skjer i nettleseren.

[Implementeringsnotater og testdata fra Sharma, Wu og Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
