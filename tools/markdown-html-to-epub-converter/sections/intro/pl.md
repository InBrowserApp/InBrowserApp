## Utwórz e-book z manuskryptu w Markdown lub HTML

Wklej szkic w formacie Markdown lub HTML albo otwórz plik `.md`, `.markdown`, `.html` lub `.htm` w kodowaniu UTF-8. Możesz podać tytuł, autora i język książki. Wybierz **Konwertuj na EPUB**, a następnie pobierz książkę. Manuskrypt przez cały czas pozostaje na Twoim urządzeniu.

## Podziel tekst na rozdziały i uzupełnij dane książki

Nagłówki najwyższego poziomu użytego w manuskrypcie stają się rozdziałami. Na przykład dwa nagłówki Markdown zaczynające się od `#` tworzą dwa rozdziały. Nagłówki z `##` pozostają w odpowiednich rozdziałach. Tekst przed pierwszym nagłówkiem rozdziału zostaje zachowany. Plik EPUB zawiera spis treści, z którego można przejść bezpośrednio do każdego rozdziału.

Jeśli pozostawisz pole tytułu puste, konwerter użyje tytułu dokumentu HTML lub pierwszego nagłówka. Język książki określisz tagiem takim jak `en` lub `zh-CN`. Dokument HTML może też wskazywać język za pomocą atrybutu `lang`.

## Co zostaje zachowane w pliku EPUB?

Układ tekstu w pliku EPUB dopasowuje się do ekranu i rozmiaru czcionki wybranego przez czytelnika. Konwerter zachowuje podstawowe formatowanie tekstu, listy, tabele, bloki kodu, linki do istniejących nagłówków i obsługiwane obrazy osadzone w źródle. Pomija obrazy wskazane za pomocą ścieżki lokalnej lub adresu internetowego, a także własne style, skrypty i multimedia. Jeśli pominięty obraz ma tekst alternatywny, ten tekst zostaje zachowany.

Sprawdź układ i kolejność rozdziałów w [czytniku EPUB](/pl/tools/epub-reader/). Przed udostępnieniem książki sprawdź jej strukturę w [walidatorze EPUB](/pl/tools/epub-validator/).
