## Jak przekonwertować tablicę JSON na JSON Lines

Wybierz **JSON → JSONL** i wklej tablicę JSON. Kliknij **Konwertuj na JSONL**, aby umieścić każdy element w osobnym wierszu. Otwarcie pliku w kodowaniu UTF-8 lub wczytanie przykładu od razu uruchamia konwersję. Jeśli plik ma rozszerzenie `.jsonl` lub `.ndjson`, konwerter automatycznie wybiera odwrotny kierunek.

Na przykład API może zwrócić dwa zdarzenia w jednej tablicy.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

W pliku JSONL powstaną dwa rekordy. Nie ma już nawiasów kwadratowych wokół całej kolekcji ani przecinków między wierszami.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Jak przekonwertować JSONL lub NDJSON na tablicę JSON

Wybierz **JSONL → JSON**, aby połączyć wpisy z dziennika lub wyeksportowane rekordy w jedną tablicę. Każdy niepusty wiersz musi zawierać jedną pełną wartość JSON. Rekordem może być obiekt, ciąg znaków, liczba, wartość logiczna, `null` lub tablica. Zagnieżdżona tablica pozostaje jednym elementem.

Konwerter pomija puste wiersze. Jeśli rekord jest niekompletny, podaje numer wiersza w pliku źródłowym. Popraw ten wiersz i ponów konwersję. Aby sprawdzić poszczególne rekordy, otwórz narzędzie [Przeglądarka i walidator JSONL](/pl/tools/jsonl-viewer/).

## Co pozostaje bez zmian podczas konwersji?

Konwerter zachowuje kolejność rekordów, dokładne wartości dużych identyfikatorów liczbowych, takich jak `9007199254740993`, oraz spacje wewnątrz ciągów znaków. Znak nowego wiersza w ciągu znaków zapisz jako `\n`, aby cały rekord zmieścił się w jednym wierszu. Pojedynczy obiekt JSON zajmie jeden wiersz. Po konwersji w drugą stronę otrzymasz tablicę zawierającą ten obiekt. Z pustej tablicy powstanie pusty plik JSONL.

Pliki pozostają w przeglądarce. Nawet jeśli podgląd pokazuje tylko część wyniku, możesz go skopiować lub pobrać w całości. Jeśli potrzebujesz arkusza z osobnym wierszem dla każdego obiektu, użyj narzędzia [Konwerter JSONL na CSV](/pl/tools/jsonl-to-csv-converter/).
