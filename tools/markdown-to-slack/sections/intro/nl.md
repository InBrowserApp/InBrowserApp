## Een melding voor een Slack-app opmaken

Plak Markdown uit een releasebericht, issue of rapport. Kopieer de mrkdwn-tekst voor een Slack API-veld dat deze accepteert, of kies **Sectie-JSON** voor één Block Kit-sectie. Voeg dat object toe aan de `blocks`-array van je payload. De converter werkt lokaal. Hij plaatst geen berichten en opent geen links.

Slack gebruikt op verschillende plaatsen verschillende formaten. De berichteditor kan API-syntaxis letterlijk weergeven. Als je app al een [Markdown-blok](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) gebruikt, kan dat standaard Markdown rechtstreeks accepteren.

## Wat verandert er in mrkdwn?

- `**Ready**` wordt `*Ready*`. Koppen worden vetgedrukte regels, cursief gebruikt underscores en doorhalen gebruikt aan beide kanten één tilde.
- `[Docs](https://example.org/guide)` wordt `<https://example.org/guide|Docs>`. HTTP-, HTTPS- en mailto-links gebruiken Slack-syntaxis. Relatieve links hebben een absolute URL nodig om aanklikbaar te zijn.
- Lijsten gebruiken opsommingstekens, cijfers of taaksymbolen. Tabellen worden platte tekst in een codeblok. Afbeeldingen gebruiken hun alternatieve tekst en link. Ruwe HTML wordt als tekst weergegeven.

De converter escaped de letterlijke tekens `&`, `<` en `>` zodat tekst zoals `<@U123>` geen handmatige vermelding wordt. Slack heeft niet voor elke Markdown-functie een exacte tegenhanger. Controleer geneste nadruk, letterlijke opmaaktekens en code met backticks voordat je het bericht verzendt.

## Hoe lang mag een sectie zijn?

Een [section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) accepteert maximaal 3.000 teksttekens. De teller meet de omgezette mrkdwn, inclusief escape-sequenties, vóór JSON-codering. De JSON-optie stelt `verbatim` in op `true` om automatische verwerking te beperken. Zie [Slack-tekstopmaak](https://docs.slack.dev/messaging/formatting-message-text/) voor details.

Splits een langer bericht tussen alinea’s. Gebruik de [Markdown-naar-tekstconverter](/nl/tools/markdown-to-text-converter/) voor platte tekst of bekijk de bron in de [Markdown-voorvertoning](/nl/tools/markdown-previewer/).
