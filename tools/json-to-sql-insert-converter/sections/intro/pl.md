## Zamień odpowiedź API na wiersze SQL

Wklej obiekt JSON lub tablicę obiektów albo otwórz plik UTF-8. Wybierz bazę, która wykona instrukcje, i wpisz istniejącą nazwę tabeli bez cudzysłowów. W razie potrzeby wpisz schemat osobno. Sprawdź podgląd przed skopiowaniem lub pobraniem. Konwerter działa lokalnie i nie łączy się z bazą.

Na przykład dla SQLite i tabeli `users` te dane

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

dają wynik

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Mapowanie wartości JSON na SQL

Każdy odrębny klucz najwyższego poziomu staje się nazwą kolumny w cudzysłowie. Brakujący klucz i JSON `null` dają SQL `NULL`, więc brakujące pole nie uruchamia wartości domyślnej kolumny. Puste ciągi pozostają puste. SQLite traktuje nazwy kolumn ASCII różniące się tylko wielkością liter jako identyczne.

Liczby są wypisywane tak, jak je wpisano. Baza i typ kolumny określają zapisaną precyzję. Identyfikatory takie jak `"0012"` zachowaj jako ciągi w kolumnach tekstowych. Wartości logiczne stają się `TRUE` lub `FALSE` w PostgreSQL oraz `1` lub `0` w SQLite.

Zagnieżdżone obiekty i tablice pozostają razem jako tekst JSON. Aby rozdzielić właściwości na kolumny, użyj najpierw [spłaszczania JSON](../json-flattener/). Dla danych arkusza użyj [konwertera CSV na SQL](../csv-to-sql-insert-converter/).

Wynik używa partii do 500 wierszy. Przed wykonaniem sprawdź typy kolumn, ograniczenia i uprawnienia. Powtórne wstawienie może powielić dane lub naruszyć ograniczenie unikalności.
