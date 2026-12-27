## Eine Benachrichtigung für eine Slack-App formatieren

Füge Markdown aus einer Release-Notiz, einem Issue oder Bericht ein. Kopiere den mrkdwn-Text für ein Slack API-Feld, das ihn akzeptiert, oder wähle **Abschnitt als JSON** für einen einzelnen Block Kit-Abschnitt. Füge dieses Objekt dem `blocks`-Array deiner Payload hinzu. Der Konverter läuft lokal. Er sendet keine Nachrichten und öffnet keine Links.

Slack verwendet an verschiedenen Stellen unterschiedliche Formate. Im Nachrichteneditor kann API-Syntax wörtlich angezeigt werden. Wenn deine App bereits einen [Markdown-Block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) verwendet, kann dieser Standard-Markdown direkt annehmen.

## Was ändert sich in mrkdwn?

- `**Ready**` wird zu `*Ready*`. Überschriften werden zu fett gedruckten Zeilen, Kursivschrift verwendet Unterstriche und Durchgestrichenes je eine Tilde auf beiden Seiten.
- `[Docs](https://example.org/guide)` wird zu `<https://example.org/guide|Docs>`. HTTP-, HTTPS- und mailto-Links verwenden die Slack-Syntax. Relative Links benötigen eine absolute URL, um anklickbar zu sein.
- Listen verwenden Aufzählungszeichen, Zahlen oder Aufgabensymbole. Tabellen werden zu reinem Text in einem Codeblock. Bilder verwenden ihren Alternativtext und Link. Rohes HTML wird als Text angezeigt.

Der Konverter maskiert die wörtlichen Zeichen `&`, `<` und `>`, damit Text wie `<@U123>` nicht zu einer manuellen Erwähnung wird. Slack bietet nicht für jede Markdown-Funktion eine genaue Entsprechung. Prüfe verschachtelte Hervorhebungen, wörtliche Formatierungszeichen und Code mit Backticks vor dem Senden.

## Wie lang darf ein Abschnitt sein?

Ein [section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) akzeptiert bis zu 3.000 Textzeichen. Der Zähler misst das umgewandelte mrkdwn einschließlich Escape-Sequenzen vor der JSON-Kodierung. Die JSON-Option setzt `verbatim` auf `true`, um die automatische Verarbeitung einzuschränken. Details findest du unter [Slack-Textformatierung](https://docs.slack.dev/messaging/formatting-message-text/).

Teile längere Nachrichten an Absatzgrenzen auf. Verwende den [Markdown-zu-Text-Konverter](/de/tools/markdown-to-text-converter/) als reine Textalternative oder prüfe die Quelle in der [Markdown-Vorschau](/de/tools/markdown-previewer/).
