## Jak porównać dwa pliki Excel lub CSV według klucza

Otwórz starszą wersję jako plik pierwotny, a nowszą jako plik z aktualizacją. Możesz porównać dwa skoroszyty Excela, dwa pliki CSV lub po jednym pliku każdego typu. Jeśli skoroszyt zawiera kilka arkuszy, wybierz ten, który chcesz porównać. Umieść nazwy kolumn w pierwszym niepustym wierszu arkusza lub pliku CSV.

Wybierz w obu plikach kolumnę z kluczem, np. SKU, numerem zamówienia lub identyfikatorem klienta. Kolumny mogą mieć różne nazwy. Każdy rekord w danym pliku musi mieć niepusty i niepowtarzalny klucz. Narzędzie dopasowuje wartości w ich oryginalnej postaci, więc `0012` i `12` to różne klucze. Kolejność wierszy nie wpływa na wynik.

## Przeglądanie i eksportowanie różnic

Dodany rekord znajduje się tylko w pliku z aktualizacją, a usunięty tylko w pliku pierwotnym. Dla dopasowanych rekordów raport pokazuje wartość pierwotną i wartość po zmianie dla każdego zmienionego pola. Podsumowanie liczy rekordy. Jeśli zmienią się trzy pola tego samego rekordu, zostanie on policzony raz.

Wypróbuj przykładowy cennik, aby zobaczyć zmianę ceny, produkt wycofany ze sprzedaży i nową pozycję. Przefiltruj podgląd według rodzaju zmiany lub pobierz pełny raport CSV. Otwórz raport w Excelu, Arkuszach Google lub LibreOffice, aby filtrować wyniki według rodzaju zmiany, klucza lub kolumny.

## Jakie dane są porównywane

Pola są dopasowywane na podstawie nagłówków kolumn. Raport uwzględnia również niepuste wartości z kolumny, która występuje tylko w jednym pliku. W przypadku komórek Excela porównywane są wyświetlane wartości, w tym zapisane wyniki formuł. Aby uzyskać spójne wyniki, używaj tych samych jednostek i formatów liczbowych w obu wersjach. Pliki są odczytywane lokalnie w przeglądarce.
