## Konwersja JSON Lines na CSV

Wklej dane JSON Lines (JSONL lub NDJSON) albo otwórz plik UTF-8 ze swojego urządzenia. Umieść po jednym obiekcie JSON w każdej linii. Wybierz separator, kliknij **Konwertuj na CSV**, a potem skopiuj lub pobierz wynik do użycia w Excelu, Arkuszach Google lub innym narzędziu do pracy z danymi. Konwersja odbywa się w przeglądarce.

## Jak rekordy stają się wierszami tabeli

Każdy obiekt tworzy jeden wiersz. Klucze ze wszystkich rekordów stają się nagłówkami kolumn w kolejności pierwszego wystąpienia. Dzięki temu pola z dalszych linii również mają własne kolumny. Brakujące pola i wartości JSON `null` dają puste komórki. Puste linie są pomijane. Zagnieżdżone obiekty i tablice pozostają w komórce w formacie JSON, więc można je później odczytać jako dane strukturalne.

Jeśli pierwszy rekord ma pola `id` i `status`, a drugi ma pola `id` i `tags`, powstaną trzy kolumny z nagłówkami `id`, `status` i `tags`. W pierwszym wierszu komórka `tags` będzie pusta. W drugim komórka `status` będzie pusta, a cała tablica `["beta","mobile"]` może znaleźć się w jednej komórce `tags`.

## Otwieranie CSV w arkuszu kalkulacyjnym

Wybierz przecinek dla standardowego CSV, średnik, jeśli wymagają tego ustawienia importu, albo tabulator dla wartości rozdzielonych tabulatorami. Podczas otwierania danych z nieznanych źródeł w arkuszu pozostaw włączoną opcję **Zapisuj formuły jako tekst**. Dodaje apostrof na początku tekstu w komórkach i nagłówkach, które mogłyby zostać zinterpretowane jako formuły. Wyłącz tę opcję, jeśli system docelowy oczekuje oryginalnego tekstu.
