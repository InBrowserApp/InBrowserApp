## Eksportowanie notatek Google Keep za pomocą Google Takeout

W Google Takeout odznacz wszystkie produkty, wybierz Keep i poproś o eksport ZIP. Pobierz archiwum i otwórz je tutaj. Możesz też wybrać pojedyncze pliki JSON z wypakowanego folderu Keep. ZIP najlepiej sprawdzi się, gdy notatki zawierają obrazy lub nagrania głosowe.

Wyszukaj tytuł, aby sprawdzić notatkę, a następnie skopiuj Markdown lub pobierz pojedynczy plik `.md`. Pobierz ZIP dla całej partii. Wyszukiwanie zmienia tylko podgląd. Pliki są przetwarzane lokalnie w przeglądarce.

## Zawartość Markdown

Każda notatka otrzymuje numerowaną nazwę pliku, dzięki czemu notatki o tym samym tytule pozostają oddzielne. Tytuł staje się nagłówkiem. Zaznaczony element staje się `- [x] Spakuj`, a niezaznaczony `- [ ] Spakuj`. Lista zachowuje kolejność z eksportu JSON. Etykiety, dostępne daty w UTC oraz stan przypięcia lub archiwizacji pojawiają się w metadanych YAML.

Notatki archiwalne są uwzględniane. Notatki w koszu i nieczytelne rekordy są pomijane. Konwerter używa zwykłego tekstu i danych list kontrolnych. Formatowanie, przypomnienia, współpracownicy i uprawnienia udostępniania nie są przenoszone.

## Przenoszenie plików do Obsidian

Wypakuj pobrany ZIP do folderu w swoim sejfie. Pozostaw folder `media` obok plików Markdown, aby linki względne działały. Obsługiwane obrazy i nagrania audio muszą znajdować się w tym samym folderze archiwum co notatka. Samodzielny plik JSON zawiera odwołania do załączników, ale nie ich zawartość.

Sprawdź liczniki przed usunięciem oryginałów. Jeśli brakuje załączników, poszukaj ich w innych częściach eksportu Takeout. Po zmianie układu folderów możesz użyć narzędzia [Sprawdzanie lokalnych linków Markdown](../markdown-local-link-checker/) lub obejrzeć notatkę w [Podglądzie Markdown](../markdown-previewer/).
