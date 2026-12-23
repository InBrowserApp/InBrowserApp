## Jak przekonwertować CSV na XML

Wklej zakres arkusza lub otwórz plik CSV albo TSV w UTF-8. Sprawdź wykryty separator w podglądzie. Pozostaw opcję nagłówka włączoną, jeśli pierwszy wiersz zawiera nazwy kolumn. W przeciwnym razie pierwszy wiersz staje się danymi, a kolumny noszą nazwy `column1`, `column2` itd.

Element główny obejmuje dokument. Każdy wiersz danych staje się elementem potomnym. Dla katalogu produktów zmień `rows` na `catalog`, a `row` na `product`. Przy nagłówku `sku,title` rekord `001,"Tea & coffee, 2 kg"` tworzy ten XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Co dzieje się z nietypowymi nazwami kolumn?

Unikalne nagłówki, takie jak `sku`, stają się nazwami elementów. Jeśli którykolwiek nagłówek jest pusty, powtórzony lub nie spełnia obsługiwanych reguł nazw, każda wartość używa elementu pola, np. `<field name="Unit price">12.50</field>`. Zachowuje to pisownię i kolejność kolumn. Zmień nagłówki w [edytorze CSV](/pl/tools/csv-editor/), jeśli importer wymaga konkretnych znaczników.

## Przygotowanie importu

Wartości pozostają tekstem. Puste komórki tworzą puste elementy. Pola zawierające separator lub podziały wierszy ujmij w cudzysłowy, a cudzysłowy wewnątrz nich podwój. Puste wiersze są pomijane. Każdy rekord musi mieć tę samą liczbę pól.

Konwersja odbywa się lokalnie. Dane wejściowe są ograniczone do 256 KiB, 100 kolumn i 50 000 komórek, a wynik XML do 2 MiB. Wymagany schemat sprawdź w [walidatorze schematu XML](/pl/tools/xml-schema-validator/). Do wyodrębnienia wierszy z istniejącego dokumentu użyj [XML na CSV](/pl/tools/xml-to-csv-converter/).
