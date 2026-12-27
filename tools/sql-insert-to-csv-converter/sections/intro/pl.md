## Konwersja instrukcji INSERT na CSV

Wklej jedną lub więcej instrukcji `INSERT INTO` albo otwórz plik SQL w UTF-8. Konwersja działa w przeglądarce bez połączenia z bazą danych. Podgląd aktualizuje się podczas edycji. Skopiuj lub pobierz cały CSV, aby sprawdzić dane początkowe w arkuszu.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Lista kolumn tworzy nagłówek. Bez niej CSV zaczyna się od pierwszego wiersza danych. Zachowaj tę samą nazwę tabeli, opcjonalny schemat, kolejność kolumn i sposób cytowania identyfikatorów we wszystkich instrukcjach. Oddzielaj instrukcje średnikiem.

## Jakiego SQL można użyć?

Użyj prostego `INSERT INTO … VALUES` z liczbami dziesiętnymi, wartościami logicznymi, `NULL` i ciągami w apostrofach. Apostrof wewnątrz ciągu podwój. Przecinki i podziały wiersza wewnątrz ciągów pozostają w tym samym polu. Ukośniki odwrotne w zwykłych ciągach są dosłowne. W ciągach ucieczki PostgreSQL obsługiwane są tylko podwojone ukośniki odwrotne i escapowane apostrofy. Identyfikatory ze spacjami ujmuj w cudzysłowy lub odwrotne apostrofy.

Narzędzie odczytuje wiersze literałów. Nie wykonuje zapytań, nie oblicza funkcji, nie stosuje wartości domyślnych ani nie przywraca zrzutu bazy. Najpierw usuń definicje schematu i inne instrukcje. Dla rzeczywistej bazy SQLite otwórz [przeglądarkę SQLite](/pl/tools/sqlite-viewer/). Do generowania instrukcji z wierszy arkusza użyj [CSV na SQL INSERT](/pl/tools/csv-to-sql-insert-converter/).

## NULL, tekst i formuły arkusza

Domyślnie SQL `NULL` i pusty ciąg dają puste pole. Opcja NULL zapisuje brakujące wartości jako tekst `NULL`, który wygląda tak samo jak literał tekstowy `'NULL'`. CSV nie przechowuje typów bazy danych.

Ochrona przed formułami dodaje apostrof do tekstu, który może uruchomić formułę arkusza. Wyłącz ją tylko dla zaufanych danych, gdy potrzebujesz oryginalnego tekstu. Importuj identyfikatory jako tekst, aby zachować zera wiodące i długie liczby. [Edytor CSV](/pl/tools/csv-editor/) pomaga sprawdzić wyeksportowane pola.
