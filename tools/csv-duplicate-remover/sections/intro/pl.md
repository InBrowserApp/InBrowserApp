## Jak usunąć zduplikowane wiersze z CSV

Wklej zakres arkusza lub otwórz plik UTF-8. Sprawdź separator w podglądzie, szczególnie gdy dane zawierają przecinki dziesiętne. Zmień automatyczne wykrywanie, jeśli kolumny wyglądają niepoprawnie. Wyłącz **Pierwszy wiersz to nagłówek**, jeśli pierwszy rekord zawiera dane. Puste wiersze są pomijane, ale podziały wierszy w cudzysłowie należą do pola.

**Cały wiersz** porównuje wszystkie pola. Aby znaleźć powtarzające się zamówienia lub kontakty, wybierz **Wybrane kolumny** oraz identyfikator zamówienia albo adres e-mail. Kilka kolumn tworzy klucz złożony, na przykład identyfikator zamówienia i kod produktu. Jeśli którekolwiek wybrane pole jest puste, wiersz pozostaje osobno, aby nie łączyć niepowiązanych rekordów.

## Który rekord zachować?

Załóżmy, że wiersze to `A7,Herbata,2`, `B8,Kawa,1` i `A7,Herbata,5`. Jako całe wiersze wszystkie są różne. Porównanie pierwszej kolumny z zachowaniem ostatniego wystąpienia pozostawia `B8,Kawa,1`, a potem `A7,Herbata,5`. Widok usuniętych zawiera `A7,Herbata,2`. Ostatnie oznacza ostatnie w danych wejściowych, więc sprawdź kolejność przed aktualizacją.

Porównanie jest dokładne. Wielkość liter, spacje i zera początkowe mają znaczenie. `007` i `7` pozostają różne. Przed porównaniem popraw niespójne wpisy w [edytorze CSV](/pl/tools/csv-editor/).

## Sprawdzenie i eksport

Przełączaj widok zachowanych i usuniętych wierszy, aby zobaczyć pierwszych dziesięć z każdej grupy. Kopiowanie i pobieranie eksportuje wszystkie wiersze aktywnego zbioru w kolejności źródłowej, z tym samym separatorem i opcjonalnym nagłówkiem. Cudzysłowy mogą się zmienić. Tekst podobny do formuł pozostaje zachowany, więc nieznane pliki importuj do arkusza jako tekst.

Przetwarzanie odbywa się w tej przeglądarce. Limit to 256 KiB tekstu UTF-8, 100 kolumn i 50 000 komórek wraz z nagłówkiem. Aby oczyścić kilka eksportów razem, najpierw [połącz pliki CSV](/pl/tools/merge-csv-files/).
