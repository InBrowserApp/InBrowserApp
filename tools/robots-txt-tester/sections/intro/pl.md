## Czy Googlebot może zeskanować ten adres URL?

Wklej reguły z pliku `/robots.txt` witryny, wpisz pełny adres URL lub ścieżkę, np. `/shop/item`, i wybierz nazwę robota. Wynik aktualizuje się podczas edycji. Numer wiersza pomoże znaleźć regułę, która decyduje o dostępie. Aby utworzyć nowy plik, otwórz [generator robots.txt](../robots-txt-generator/).

Tester stosuje podane reguły do ścieżki i ciągu zapytania. Pomija fragmenty takie jak `#reviews`. Nie łączy się z witryną, nie sprawdza odpowiedzi HTTP ani nie weryfikuje, czy plik należy do tego hosta. W środowisku produkcyjnym schemat, host i port muszą być zgodne.

## Która reguła decyduje?

Tester łączy grupy o tym samym identyfikatorze user-agent, bez rozróżniania wielkości liter. Korzysta z grupy `*` tylko wtedy, gdy nie ma dokładnie pasującej grupy. Sprawdzaj identyfikator produktu, np. `Googlebot` lub `Bingbot`, a nie pełny ciąg user-agent przeglądarki. Poszczególne roboty mogą używać aliasów lub innych grup zastępczych.

W ścieżkach wielkość liter ma znaczenie. Decyduje najdłuższy pasujący wzorzec, a przy równej długości wygrywa `Allow`. Na przykład `Disallow: /shop/` blokuje `/shop/item`, ale `Allow: /shop/public/` pozwala robotowi odwiedzić `/shop/public/catalog`. Puste `Disallow:` nie nakłada ograniczeń.

Gwiazdka pasuje do zera lub większej liczby znaków. Znak dolara na końcu wyznacza koniec ścieżki. Dlatego `Disallow: /*.pdf$` blokuje `/guide.pdf`, ale nie pasuje do `/guide.pdf?v=2`. Tester przyjmuje do 500 KiB i uwzględnia `User-agent`, `Allow` oraz `Disallow`. Inne pola, takie jak `Sitemap`, nie decydują o dostępie do skanowania.

## Czy zablokowana strona może nadal pojawić się w wyszukiwarce?

Tak. Wyszukiwarki mogą odkryć jej adres URL przez linki. Robot zablokowany przez robots.txt zwykle nie może odczytać dyrektywy `noindex` na stronie. Do ochrony prywatnych treści użyj uwierzytelniania. Reguły dopasowania opisują [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) i [przykłady Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
