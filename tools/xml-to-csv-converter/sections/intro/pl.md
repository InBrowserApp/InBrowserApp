## Konwersja rekordów XML na wiersze arkusza

Wklej XML lub otwórz plik UTF-8. Konwerter proponuje powtarzający się element. Sprawdź jego ścieżkę i liczbę dopasowań, wybierz przecinek, średnik lub tabulator i pobierz wynik. Przetwarzanie odbywa się w przeglądarce.

Na przykład dwa elementy `<item>` w `<catalog>` dają po wybraniu `/catalog/item` dwa wiersze. Wpis taki jak `<item id="007"><name>Tea</name></item>` tworzy `item/@id` i `item/name` o wartościach `007` i `Tea`. Importuj kolumnę ID jako tekst, aby zachować początkowe zera.

## Jak obsługiwane są zagnieżdżone pola XML?

- Nazwy elementów tworzą ścieżki oddzielone `/`. Atrybuty zaczynają się od `@`. Prefiksy przestrzeni nazw pozostają w nazwach, a deklaracje są pomijane.
- Powtarzające się pola otrzymują osobne kolumny, np. `item/tag` i `item/tag[2]`. Brakujące wartości i puste pola są pustymi komórkami. Kolumny zachowują kolejność pierwszego wystąpienia pól.
- Wybór głębszego elementu wiersza wyklucza przodków i elementy sąsiednie. Na przykład `/catalog/item/tag` daje wiersz na każdy tag bez ID elementu.

## Co sprawdzić przed otwarciem CSV?

Pola zawierające separatory, cudzysłowy lub podziały wierszy są automatycznie ujmowane w cudzysłowy. Dla wartości mogących działać jako formuły arkusza konwerter oferuje prefiks apostrofu, domyślnie włączony. Pozostaw go dla nieznanych danych.

CSV najlepiej działa z regularnymi rekordami. Nie zachowuje kolejności tekstu mieszanego z elementami potomnymi ani nie odróżnia brakujących wartości od pustych. Dla danych hierarchicznych użyj [konwertera XML na JSON](/pl/tools/xml-to-json-converter/). Tabelę edytuj w [edytorze CSV](/pl/tools/csv-editor/).
