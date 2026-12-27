## Zamień tablicę JSON na tabelę HTML

Wklej tablicę obiektów lub otwórz plik JSON zapisany w UTF-8. Każdy obiekt staje się wierszem, a każde pole nagłówkiem kolumny. Jeśli odpowiedź API umieszcza listę w polu takim jak `data`, użyj [formatowania JSON](../json-formatter/), aby znaleźć i skopiować samą tablicę.

Na przykład `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` daje dwa wiersze i trzy kolumny. Wynik Maya pozostaje równy `0`. Brak wyniku Leo oznacza pustą komórkę. Jawna wartość `null` jest wyświetlana jako tekst. Długie identyfikatory liczbowe zachowują wszystkie cyfry.

## Jak zagnieżdżone pola stają się kolumnami

Przy włączonym rozwijaniu `{"contact":{"city":"Oslo"}}` tworzy kolumnę o nazwie `contact.city`. Przed dosłowną kropką w nazwie pola pojawia się odwrotny ukośnik, aby odróżnić oba sposoby zapisu. Wyłącz rozwijanie, aby zachować każdy zagnieżdżony obiekt jako zwarty JSON. Tablice zawsze pozostają w jednej komórce.

## Skopiuj tabelę lub pobierz stronę

Sprawdź podgląd, a następnie skopiuj fragment `<table>` do źródła HTML raportu lub wpisu na blogu. Nagłówki kolumn używają `<th scope="col">`, aby czytniki ekranu mogły powiązać je z komórkami danych. Konwerter zapisuje `A&B` jako `A&amp;B`, traktuje znaczniki jak tekst i zamienia podziały wiersza na `<br>`. Wyglądem steruje CSS Twojej strony.

Pobierz samodzielny plik HTML, aby otworzyć go bezpośrednio w przeglądarce. W pliku README użyj narzędzia [JSON na tabelę Markdown](../json-to-markdown-table-converter/). Dla komórek arkusza kalkulacyjnego użyj narzędzia [CSV na tabelę HTML](../csv-to-html-table-converter/).

Konwersja odbywa się lokalnie. Limity to 64 KiB danych wejściowych UTF-8, 50 kolumn i 2 000 komórek danych, w tym pustych.
