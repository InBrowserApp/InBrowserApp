## Łączenie plików JSON w kolejności

Wybierz co najmniej dwa pliki JSON w UTF-8. Każdy musi zawierać jedną pełną wartość JSON. Przesuń pliki lub posortuj je według nazw, aby `part2.json` znalazł się przed `part10.json`. Sprawdź podgląd, skopiuj wynik lub pobierz `merged.json`. Przetwarzanie odbywa się w przeglądarce.

## Scalanie tablic i zagnieżdżonych obiektów

Dla osobnych stron odpowiedzi API połączenie `[1, 2]` i `[2, 3]` daje `[1, 2, 2, 3]`. Kolejność i duplikaty są zachowane. Ta sama zasada dotyczy tablic w obiektach.

Obiekty konfiguracyjne są scalane klucz po kluczu. Połączenie `{"ui":{"theme":"light","size":12}}` z `{"ui":{"theme":"dark"}}` zachowuje `size` jako 12 i zmienia `theme` na `"dark"`. Gdy odpowiadające wartości nie są dwiema tablicami ani dwoma obiektami, wygrywa późniejsza wartość. Również `null` zastępuje wcześniejszą wartość, zamiast usuwać klucz. Sprawdź liczbę zastąpień przed pobraniem.

## Zachowanie osobnych dokumentów

Wybierz **jeden element tablicy na plik**, aby zachować każdą wartość główną, w tym ciągi znaków, liczby i różne typy. Na przykład `[1, 2]` i `[3]` stają się `[[1, 2], [3]]`. Duże identyfikatory liczbowe zachowują swoje cyfry.

Dla pliku z jedną wartością JSON w wierszu użyj najpierw [konwertera JSON i JSONL](/pl/tools/json-jsonl-converter/). Do sprawdzenia zmian między wersjami użyj [porównywarki JSON](/pl/tools/json-diff-path/).
