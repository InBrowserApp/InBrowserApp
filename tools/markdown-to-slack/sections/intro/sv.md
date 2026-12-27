## Formatera en avisering för en Slack-app

Klistra in Markdown från en versionsanteckning, ett ärende eller en rapport. Kopiera mrkdwn-texten till ett Slack API-fält som tar emot den, eller välj **Sektion som JSON** för en enda Block Kit-sektion. Lägg till objektet i `blocks`-arrayen i din payload. Konverteraren körs lokalt. Den publicerar inga meddelanden och öppnar inga länkar.

Slack använder olika format på olika ställen. Meddelanderedigeraren kan visa API-syntax bokstavligt. Om appen redan använder ett [Markdown-block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) kan det ta emot standard Markdown direkt.

## Vad ändras i mrkdwn?

- `**Ready**` blir `*Ready*`. Rubriker blir fetstilta rader, kursiv stil använder understreck och genomstrykning använder ett tilde på varje sida.
- `[Docs](https://example.org/guide)` blir `<https://example.org/guide|Docs>`. HTTP-, HTTPS- och mailto-länkar använder Slacks syntax. Relativa länkar behöver en absolut URL för att kunna klickas på.
- Listor använder punkter, siffror eller uppgiftssymboler. Tabeller blir ren text i ett kodblock. Bilder använder sin alternativa text och länk. Obehandlad HTML visas som text.

Konverteraren escape-kodar de bokstavliga tecknen `&`, `<` och `>` så att text som `<@U123>` inte blir en manuell omnämning. Slack har inte en exakt motsvarighet till varje Markdown-funktion. Kontrollera nästlad betoning, bokstavliga formateringstecken och kod med backtick-tecken innan du skickar.

## Hur lång får en sektion vara?

Ett [section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) tar emot upp till 3 000 texttecken. Räknaren mäter konverterad mrkdwn, inklusive escape-sekvenser, före JSON-kodning. JSON-alternativet sätter `verbatim` till `true` för att begränsa automatisk tolkning. Se [Slacks textformatering](https://docs.slack.dev/messaging/formatting-message-text/) för detaljer.

Dela upp längre meddelanden mellan stycken. Använd [Markdown-till-text-konverteraren](/sv/tools/markdown-to-text-converter/) för ren text eller granska källan i [Markdown-förhandsvisningen](/sv/tools/markdown-previewer/).
