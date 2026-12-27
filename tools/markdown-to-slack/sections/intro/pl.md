## Formatowanie powiadomienia aplikacji Slack

Wklej Markdown z informacji o wydaniu, zgłoszenia lub raportu. Skopiuj tekst mrkdwn do pola Slack API, które go obsługuje, albo wybierz **Sekcja JSON** dla jednej sekcji Block Kit. Dodaj obiekt do tablicy `blocks` w ładunku. Konwerter działa lokalnie, nie wysyła wiadomości ani nie otwiera linków. Slack używa różnych formatów; edytor wiadomości może wyświetlić składnię API dosłownie. Aplikacja korzystająca z [bloku Markdown](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/) może przyjąć zwykły Markdown bezpośrednio.

## Co zmienia się w mrkdwn?

- `**Ready**` → `*Ready*`. Nagłówki stają się pogrubionymi wierszami, kursywa używa podkreśleń, a przekreślenie pojedynczej tyldy po obu stronach.
- `[Docs](https://example.org/guide)` → `<https://example.org/guide|Docs>`. Linki HTTP, HTTPS i mailto używają składni Slacka. Linki względne wymagają bezwzględnego adresu URL, aby można je było kliknąć.
- Listy używają punktorów, numerów lub symboli zadań. Tabele stają się zwykłym tekstem w bloku kodu. Obrazy używają tekstu alternatywnego i linku; surowy HTML jest wyświetlany jako tekst.

Konwerter stosuje sekwencje ucieczki dla `&`, `<` i `>`, aby `<@U123>` nie stało się ręczną wzmianką. Slack nie ma dokładnego odpowiednika każdej funkcji Markdown. Przed wysłaniem sprawdź zagnieżdżone wyróżnienia, dosłowne znaki formatowania i kod zawierający odwrotne apostrofy.

## Jak długa może być sekcja?

[Blok sekcji](https://docs.slack.dev/reference/block-kit/blocks/section-block/) przyjmuje do 3000 znaków tekstu. Licznik mierzy przekonwertowany mrkdwn, w tym sekwencje ucieczki, przed kodowaniem JSON. Opcja JSON ustawia `verbatim` na `true`, ograniczając automatyczne przetwarzanie. Zobacz [formatowanie tekstu Slacka](https://docs.slack.dev/messaging/formatting-message-text/).

Dłuższą wiadomość podziel na granicach akapitów. Użyj [konwertera Markdown na tekst](/pl/tools/markdown-to-text-converter/), aby uzyskać zwykły tekst, lub sprawdź źródło w [podglądzie Markdown](/pl/tools/markdown-previewer/).
