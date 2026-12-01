## Lag en kampanjelenke med UTM-parametere

Lim inn destinasjonsadressen og fyll inn kampanjeverdiene. Velg **Kopier nettadresse** for å legge den ferdige lenken inn i et nyhetsbrev, en annonse eller et innlegg i sosiale medier. Velg **Bruk eksempel** for å se en adresse som allerede har en spørringsparameter og et URL-fragment.

## Velg kampanjeparametere

Google Analytics anbefaler `utm_source` for trafikkilden, `utm_medium` for kanalen og `utm_campaign` for kampanjenavnet. For et nyhetsbrev kan du for eksempel bruke `newsletter`, `email` og `spring_launch`. Legg til kampanje-ID eller kildeplattform hvis du bruker dem i rapporteringen. Bruk `utm_term` for et betalt søkeord og `utm_content` for å skille mellom lenker eller annonsevarianter. [Google Analytics-veiledning for kampanjeadresser](https://support.google.com/analytics/answer/10917952)

## Behold eksisterende spørringsparametere og fragmenter

Når du fyller ut et felt, erstatter verktøyet den tilsvarende UTM-parameteren. Hvis feltet står tomt, beholdes en eventuell eksisterende parameter. En nettadresse som slutter på `?category=shoes#featured`, beholder for eksempel både kategorien og fragmentet når verktøyet legger til kampanjeparametere. Mellomrom og tegn utenfor ASCII blir kodet i den ferdige nettadressen.

## Skriv kampanjenavn på samme måte

Analytics kan rapportere `Newsletter` og `newsletter` som forskjellige verdier. Bruk samme stavemåte og samme bruk av store og små bokstaver i alle lenker. For å sammenligne plasseringer i den samme kampanjen beholder du kampanjenavnet og bruker ulike innholdsverdier, for eksempel `header_button` og `footer_link`.
