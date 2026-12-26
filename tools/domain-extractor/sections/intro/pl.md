## Wyodrębnianie domen z kolumny adresów URL

Wklej adresy z arkusza, listy zakładek lub raportu, po jednym w każdym wierszu. Narzędzie usuwa protokół, dane logowania, port, ścieżkę, zapytanie i fragment. Zachowuje pierwsze wystąpienie każdej domeny w kolejności źródłowej. Skopiuj wynik do nowej kolumny lub pobierz plik tekstowy.

Na przykład `https://shop.example.co.uk/cart?id=42` i `www.example.co.uk` dają jeden wynik: `example.co.uk`. Jeśli zachowasz subdomeny, otrzymasz dwie nazwy hostów: `shop.example.co.uk` i `www.example.co.uk`. Wyłącz usuwanie duplikatów, aby zachować powtórzenia.

## Co jest uznawane za domenę?

Domyślnie wynikiem jest domena możliwa do rejestracji, nazywana czasem domeną główną. Obejmuje publiczny sufiks i jedną etykietę po jego lewej stronie. Pobranie tylko dwóch ostatnich części nazwy hosta dałoby `co.uk` dla każdej witryny z tym sufiksem.

Dołączona lista Public Suffix List zawiera także sufiksy prywatne. Przykładowo `alice.github.io` i `bob.github.io` pozostają osobnymi witrynami. Wyniki są zapisywane małymi literami. Nazwy międzynarodowe używają zapisu ASCII [Punycode](/pl/tools/unicode-punycode-converter/), więc `bücher.de` zmienia się w `xn--bcher-kva.de`.

## Dlaczego wyników jest mniej niż wierszy?

Narzędzie przyjmuje linki HTTP i HTTPS, adresy zaczynające się od `//` oraz same nazwy hostów z opcjonalną ścieżką. Pomija puste wiersze, adresy e-mail i IP, nieprawidłowe nazwy hostów, sufiksy bez nazwy witryny i sufiksy spoza dołączonej listy. Pominięte wiersze nie zostawiają pustych miejsc, nawet po wyłączeniu usuwania duplikatów. Przetwarzanie odbywa się w przeglądarce bez sprawdzania, czy witryna istnieje.

W przypadku linków w akapitach najpierw [wyodrębnij adresy URL z tekstu](/pl/tools/url-extractor/). Dla kodu źródłowego strony użyj [narzędzia do wyodrębniania linków z HTML](/pl/tools/html-link-extractor/).
