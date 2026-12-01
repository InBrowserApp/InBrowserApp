## Sprawdź kod HTML lub mapę witryny XML

Wklej sekcję head kodu HTML strony lub otwórz lokalny plik HTML, aby sprawdzić linki do wersji alternatywnych. Jeśli HTML nie zawiera bezwzględnego kanonicznego adresu URL, wpisz adres opublikowanej strony. Wybierz **Mapa witryny XML**, aby sprawdzić znaczniki `xhtml:link` w mapie witryny. Narzędzie analizuje dostarczony kod w przeglądarce.

## Odczytaj kody języków i adresy wersji alternatywnych

Użyj obsługiwanego kodu języka, np. `en`, z opcjonalnym kodem systemu pisma lub regionu, jak w `zh-Hans` lub `en-GB`. Użyj `x-default`, jeśli chcesz wskazać domyślną stronę. Każdy link do wersji alternatywnej wymaga bezwzględnego adresu URL. Powtórzony kod języka na jednej stronie może utrudnić ustalenie, która wersja jest właściwa.

## Sprawdź linki do tej samej strony i linki zwrotne

Strona z hreflang powinna zawierać link do samej siebie. Jeśli mapa witryny zawiera też stronę alternatywną, narzędzie może sprawdzić, czy ta odsyła do strony źródłowej. **Nie sprawdzono linku zwrotnego** oznacza, że dostarczony kod nie wystarcza do weryfikacji linku. Podaj mapę witryny zawierającą obie strony, aby porównać je w jednym sprawdzeniu.

## Przejrzyj wyniki przed publikacją

Zacznij od stron, na których wykryto problemy. Popraw kod HTML lub mapę witryny, a następnie sprawdź zaktualizowane znaczniki. Upewnij się, że każdy link alternatywny prowadzi do opublikowanej wersji w odpowiednim języku. [Wskazówki Centrum wyszukiwarki Google dotyczące zlokalizowanych wersji stron](https://developers.google.com/search/docs/specialty/international/localized-versions)
