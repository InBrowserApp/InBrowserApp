## Konverter JSON Lines til CSV

Lim inn JSON Lines (JSONL eller NDJSON), eller åpne en UTF-8-fil fra enheten din. Skriv ett JSON-objekt per linje. Velg et skilletegn, trykk på **Konverter til CSV**, og kopier eller last ned resultatet til Excel, Google Regneark eller et annet dataverktøy. Konverteringen skjer i nettleseren.

## Slik blir oppføringer til tabellrader

Hvert objekt blir én rad. Nøklene fra alle oppføringene blir kolonneoverskrifter i den rekkefølgen de først dukker opp. Felt som først vises lenger ned, får også egne kolonner. Manglende felt og JSON-verdien `null` gir tomme celler. Tomme linjer hoppes over. Nestede objekter og tabeller beholdes som JSON i én celle, slik at de kan leses inn igjen som strukturerte data.

Hvis den første oppføringen har feltene `id` og `status`, og den andre har `id` og `tags`, får du kolonnene `id`, `status` og `tags`. På første rad er `tags` tom. På andre rad er `status` tom, mens hele `["beta","mobile"]` kan ligge i `tags`-cellen.

## Åpne CSV i et regneark

Bruk komma for standard CSV, semikolon hvis importinnstillingene krever det, eller tabulator for tabulatordelte verdier. La **Behandle formler som tekst** være på når du åpner data fra en ukjent kilde i et regneark. Det legger til en apostrof foran celleinnhold og kolonneoverskrifter som kan tolkes som formler. Slå av valget hvis mottakersystemet forventer den opprinnelige teksten.
