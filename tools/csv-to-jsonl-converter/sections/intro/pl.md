## Jak przekonwertować CSV na JSON Lines

Wklej zakres z arkusza lub otwórz plik CSV albo TSV w kodowaniu UTF-8. Sprawdź wykryty separator w podglądzie. Domyślnie pierwszy wiersz dostarcza klucze JSON. Każdy nagłówek musi być unikalny i niepusty. Jeśli plik zaczyna się od danych, wyłącz opcję pierwszego wiersza, aby wygenerować klucze takie jak `column1` i `column2`.

Każdy rekord danych staje się osobnym obiektem JSON. Puste wiersze są pomijane, a puste komórki pozostają pustymi ciągami znaków. Pola zawierające separator lub znak nowego wiersza ujmij w cudzysłowy. Znak nowego wiersza w polu ujętym w cudzysłów zmienia się w sekwencję specjalną, np. `\n`, dzięki czemu obiekt pozostaje w jednym wierszu. Konwersja odbywa się lokalnie w przeglądarce.

## Przykład z kodem produktu

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Po włączeniu wykrywania wartości ilości stają się liczbami. Początkowe zero sprawia, że każdy kod produktu pozostaje tekstem.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

W przypadku numerów kont i innych identyfikatorów pozostaw wykrywanie wyłączone. Domyślnie każda wartość jest ciągiem znaków. Wykrywanie rozpoznaje liczby JSON oraz literały `true`, `false` i `null` pisane małymi literami, nawet w polach CSV ujętych w cudzysłowy. Konwerter zapisuje liczby bezpośrednio, ale niektóre programy zaokrąglają duże liczby całkowite. Daty, przecinki dziesiętne i wartości otoczone spacjami pozostają tekstem.

## Kiedy używać JSONL lub NDJSON

W [JSON Lines](https://jsonlines.org/) i NDJSON rekordy są oddzielone znakami nowego wiersza. Narzędzia do importu wsadowego, takie jak BigQuery, mogą odczytywać po jednym obiekcie. Pobrany plik UTF-8 nie ma znacznika kolejności bajtów i kończy się znakiem nowego wiersza. Kopiowanie i pobieranie obejmuje wszystkie rekordy, nawet gdy podgląd jest skrócony.

Użyj [przeglądarki JSONL](../jsonl-viewer/), aby sprawdzić poszczególne rekordy. Jeśli API oczekuje jednej tablicy, wybierz [CSV na JSON](../csv-to-json-converter/). Aby przenieść rekordy z powrotem do arkusza, użyj [JSONL na CSV](../jsonl-to-csv-converter/).
