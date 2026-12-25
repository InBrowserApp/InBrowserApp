## Slik trekker du ut lenker fra HTML

Lim inn kildekoden til en artikkel, navigasjonsmeny eller e-postmal, eller åpne en HTML-fil i UTF-8 på opptil 2 MiB. Verktøyet viser lenker i dokumentrekkefølge, inkludert duplikater. Det leser merkingen lokalt uten å laste bilder, kjøre skript eller åpne lenker.

Bruk **Kopier URL-er** for ett mål per linje. Velg **Last ned CSV** for å undersøke mål, lenketekst og `rel`-verdier i et regneark. Gjentatte lenker lar deg sammenligne etiketter for samme mål.

## Gjør relative lenker om til fullstendige URL-er

Lim for eksempel inn denne lenken og skriv `https://example.org/docs/start` som URL til den opprinnelige siden.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Målet er `https://example.org/prices`, lenketeksten er `Pricing` og relasjonen er `nofollow`. Hvis den første `<base href>` i HTML-koden er gyldig, har den forrang. Uten en baseadresse forblir relative lenker relative.

## Hvilke lenker er inkludert?

Verktøyet leser ikke-tomme `href`-verdier på `<a>` og `<area>`. Det inkluderer nettlenker, fragmenter, e-post- og telefonlenker. Andre skjemaer som `javascript:` og `data:` hoppes over. Bildelenker kan bruke alternativ tekst. Etiketter kommer fra kilden og kan avvike fra den gjengitte siden.

Lenker som bare opprettes av skript mangler i statisk HTML. For ren tekst eller Markdown, bruk [Trekk ut URL-er fra tekst](/no/tools/url-extractor/). For å lese avsnittene rundt, bruk [HTML til tekst](/no/tools/html-to-text-converter/).
