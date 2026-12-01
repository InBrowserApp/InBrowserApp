## Konwersja rekordów CSV na polecenia SQL INSERT

Wklej dane lub otwórz lokalny plik CSV albo TSV w kodowaniu UTF-8. Wybierz SQLite lub PostgreSQL, wpisz nazwę tabeli docelowej i kliknij **Generuj SQL**. Narzędzie obsługuje przecinki, średniki i tabulatory. Jeśli separator zostanie wykryty nieprawidłowo, wybierz go samodzielnie. Sprawdź podgląd wygenerowanych poleceń `INSERT`, skopiuj je lub pobierz plik `.sql`. Konwersja odbywa się w przeglądarce.

## Dopasowanie danych do istniejącej tabeli

Wpisz nazwę tabeli w takiej postaci, w jakiej występuje w bazie danych. Opcjonalne pole schematu pozwala wskazać schemat tabeli, na przykład `public` w PostgreSQL. Gdy pierwszy rekord CSV zawiera nazwy kolumn, określają one, do której kolumny trafi każde pole. Jeśli plik nie ma nagłówków, wyłącz tę opcję i ułóż pola w kolejności zgodnej z kolumnami tabeli docelowej. Każdy rekord z danymi powinien zawierać tyle samo pól.

## Zachowanie wartości tekstowych i obsługa pustych pól

Narzędzie zapisuje każde pole jako literał tekstowy, w tym wartości takie jak `0012`, nazwiska takie jak `O'Connor` i tekst ze znakami nowego wiersza. To typy kolumn docelowych określają, jak baza zapisze te wartości. W kolumnie tekstowej `0012` zachowa początkowe zera. Domyślnie puste pola są zapisywane jako puste ciągi znaków. Włącz **Zapisuj puste pola jako NULL**, aby wstawić wartość SQL `NULL`.
