## Zamień kolumnę arkusza w filtr SQL

Skopiuj kolumnę bez nagłówka i wklej jedną wartość w każdym wierszu. Wybierz **IN**, aby dopasować dowolną wartość z listy, lub **NOT IN**, aby wykluczyć dopasowania. Skopiuj fragment po nazwie kolumny w zapytaniu. Generator działa lokalnie i nie łączy się z bazą danych.

Na przykład wklej poniższe trzy kody produktów.

```text
0012
O'Brien
ACME, West
```

W trybie tekstowym otrzymany filtr pasuje do takiego zapytania.

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Apostrof wewnątrz literału SQL jest podwajany. Przecinek pozostaje częścią ostatniego kodu. Jeśli wartości są w jednym wierszu oddzielonym przecinkami, użyj najpierw [konwertera list](/pl/tools/comma-separated-list-converter/), aby umieścić każdy element w osobnym wierszu.

## Kiedy używać liczb całkowitych?

Dla kodów pocztowych, numerów kont z zerami wiodącymi i nazw zachowaj **Tekst**. Wpisuj surowe wartości bez cudzysłowów SQL. Tryb liczb całkowitych przyjmuje liczby z opcjonalnym znakiem i usuwa zera wiodące. Zachowuje wszystkie cyfry dużych identyfikatorów, ale kolumna bazy musi obsługiwać ich zakres.

Puste wiersze są pomijane. Wyłącz usuwanie spacji, jeśli spacje na brzegach mają znaczenie. Usuwanie duplikatów zachowuje pierwsze wystąpienie po formatowaniu. W dłuższych listach umieść każdą wartość SQL w osobnym wierszu i użyj [formatowania SQL](/pl/tools/sql-formatter-and-linter/) do reszty zapytania.

## Jak obsługiwane są NULL i ukośniki odwrotne?

W trybie tekstowym NULL staje się ciągiem `'NULL'`. Wartość null w bazie wymaga `IS NULL`. Aby wykluczyć określone wartości i uwzględnić wiersze bez kodów, użyj warunku takiego jak `code NOT IN ('A', 'B') OR code IS NULL`.

Użyj SQLite lub PostgreSQL z włączonym `standard_conforming_strings`. Ukośniki odwrotne pozostają dosłowne. Inne ustawienia i bazy mogą interpretować je inaczej. W kodzie aplikacji wiąż wartości jako parametry zapytania. Dla dużych zbiorów rozważ załadowanie tabeli pośredniej i jej złączenie.
