## Jak zebrać odpowiedzi z formularzy PDF w Excelu

Wybierz otrzymane wypełnione formularze PDF. Gdy pojawi się podgląd skoroszytu, sprawdź nazwy plików źródłowych i wartości pól, a następnie wybierz **Pobierz plik Excel (.xlsx)**. Skoroszyt zawiera jeden wiersz na każdy odczytany plik PDF i jedną kolumnę na każde pole formularza. Jeśli plik nie ma obsługiwanych pól, obok jego nazwy pojawi się powód pominięcia. Dzięki temu możesz odszukać i sprawdzić oryginał.

Jeśli na przykład 40 dostawców odeśle ten sam formularz rejestracyjny, w jednym arkuszu Excela sprawdzisz osoby do kontaktu, identyfikatory dostawców i zaznaczenia pól wyboru. Wartości tekstowe, takie jak `00124`, zachowują zera wiodące. Pola wyboru są zapisywane jako wartości logiczne Excela, a kilka opcji wybranych z tej samej listy trafia do osobnych wierszy tekstu w jednej komórce.

## Jakie pliki PDF można wykorzystać?

Użyj interaktywnych formularzy PDF, w których można klikać pola i wpisywać dane. Takie formularze nazywa się AcroForms. Narzędzie odczytuje pola tekstowe, pola wyboru, przyciski opcji, listy rozwijane oraz pola listy. Odpowiednia komórka pozostaje pusta, jeśli pola brakuje lub nikt go nie wypełnił. Na liście plików znajdziesz też pliki PDF pominięte z powodu błędu odczytu lub użycia formularza XFA.

Jeśli ktoś wydrukował lub spłaszczył wypełniony formularz, wartości pól stały się częścią strony. Aby uwzględnić odpowiedzi, uzyskaj zapisaną interaktywną kopię formularza. Jeśli potrzebujesz wierszy i kolumn tabeli umieszczonej na stronie PDF, użyj narzędzia [Wyodrębnij tabele z PDF](/pl/tools/extract-pdf-tables/). Formularze są przetwarzane w Twojej przeglądarce.

## Jak dopasowywane są pola z różnych plików?

Skoroszyt używa dokładnych wewnętrznych nazw pól PDF, które mogą się różnić od etykiet widocznych obok pól. Jeśli w dwóch kopiach pole ma tę samą nazwę, odpowiedzi trafią do jednej kolumny. Pola o różnych nazwach trafią do osobnych kolumn. Najczytelniejsze wyniki uzyskasz, używając kopii tego samego szablonu. Jeśli ktoś odesłał formularz w innej wersji, sprawdź wynik w podglądzie.
