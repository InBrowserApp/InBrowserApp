## Formater et varsel fra en Slack-app

Lim inn Markdown fra et utgivelsesnotat, en sak eller en rapport. Kopier mrkdwn-teksten til et Slack API-felt som støtter den, eller velg **Seksjon JSON** for én Block Kit-seksjon. Legg objektet i `blocks`-arrayen i nyttelasten. Konvertereren kjører lokalt og sender ikke meldinger eller åpner lenker. Slack bruker ulike formater; meldingsfeltet kan vise API-syntaks bokstavelig. En app som bruker en [Markdown-blokk](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), kan motta vanlig Markdown direkte.

## Hva endres i mrkdwn?

- `**Ready**` → `*Ready*`. Overskrifter blir fete linjer, kursiv bruker understreker, og gjennomstreking bruker én tilde på hver side.
- `[Docs](https://example.org/guide)` → `<https://example.org/guide|Docs>`. HTTP-, HTTPS- og mailto-lenker bruker Slack-syntaks. Relative lenker trenger en absolutt URL for å være klikkbare.
- Lister bruker punkt, tall eller oppgavesymboler. Tabeller blir ren tekst i en kodeblokk. Bilder bruker alternativ tekst og lenke; rå HTML vises som tekst.

Konvertereren unnslipper `&`, `<` og `>` slik at `<@U123>` ikke blir en manuell omtale. Slack har ikke en eksakt tilsvarende funksjon for alt i Markdown. Sjekk nestet utheving, bokstavelige formateringstegn og kode med gravistegn før du sender.

## Hvor lang kan en seksjon være?

En [seksjonsblokk](https://docs.slack.dev/reference/block-kit/blocks/section-block/) godtar opptil 3000 tegn tekst. Telleren måler konvertert mrkdwn, inkludert unnslippingssekvenser, før JSON-koding. JSON-valget setter `verbatim` til `true` for å begrense automatisk tolking. Se [tekstformatering i Slack](https://docs.slack.dev/messaging/formatting-message-text/).

For lengre meldinger kan du dele Markdown ved avsnittsskiller. Bruk [Markdown til tekst-konvertereren](/no/tools/markdown-to-text-converter/) for ren tekst, eller undersøk kilden i [Markdown-forhåndsviseren](/no/tools/markdown-previewer/).
