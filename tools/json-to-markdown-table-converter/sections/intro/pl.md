## Zamiana tablicy JSON na tabelę Markdown

Wklej tablicę obiektów lub otwórz plik JSON w UTF-8. Każdy obiekt staje się wierszem. Pola znalezione później w tablicy również otrzymują kolumny. Sprawdź podgląd i skopiuj Markdown do README, zgłoszenia lub pull requestu na GitHubie. Możesz też pobrać plik `.md`.

Na przykład `[{"name":"Maya","score":0},{"name":"Leo"}]` tworzy dwa wiersze z kolumnami `name` i `score`. Wynik Mayi to `0`. Komórka Leo jest pusta, ponieważ pole nie występuje. Jawne `null` pojawia się jako tekst `null`. Duże identyfikatory liczbowe zachowują cyfry.

## Zagnieżdżone pola i tablice

Przy włączonym rozwijaniu `{"contact":{"city":"Oslo"}}` tworzy kolumnę `contact.city`. Kropka w dosłownym kluczu jest oznaczona odwrotnym ukośnikiem, aby odróżnić ją od ścieżki zagnieżdżonej. Wyłącz rozwijanie, aby zachować obiekt jako zwarty JSON. Tablice zawsze pozostają w jednej komórce.

Jeśli odpowiedź zawiera rekordy w polu takim jak `data`, skopiuj tylko tę tablicę. Najpierw sprawdź strukturę w [formaterze JSON](/pl/tools/json-formatter/).

## Co dzieje się ze znakami Markdown?

Konwerter poprzedza znaki pionowej kreski i formatowania znakami ucieczki, aby wartość `A|B` pozostała w jednej komórce. Podziały wierszy w ciągach stają się `<br>`. Podgląd pokazuje dane. Szczegóły renderowania, takie jak automatyczne linki, zależą od miejsca docelowego. Użyj [edytora tabel Markdown](/pl/tools/markdown-table-editor/), aby zmienić wyrównanie lub pojedyncze komórki.

Przetwarzanie odbywa się w przeglądarce. Limit wejścia to 64 KiB, 50 kolumn i 2 000 komórek danych, w tym pustych.
