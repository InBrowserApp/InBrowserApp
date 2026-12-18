## Oblicz brakującą cyfrę kontrolną

Wybierz format pełnego numeru. Wklej po jednym identyfikatorze w wierszu, zachowując początkowe zera. Na przykład wybierz **GTIN-13 (EAN-13) / GLN** i wpisz `400638133393`. Kalkulator doda `1`, tworząc `4006381333931`. Wpisz pełny numer, aby sprawdzić ostatnią cyfrę.

Numer 12-cyfrowy może być pełnym UPC-A albo pierwszymi 12 cyframi EAN-13. Wybrany format określa działanie. Numery w różnych formatach sprawdzaj osobno.

## Który format GS1 wybrać?

- **GTIN-8 (EAN-8)**: 7 cyfr i cyfra kontrolna. Skrócony kod UPC-E podlega innym zasadom.
- **GTIN-12 (UPC-A)**: 11 cyfr i cyfra kontrolna.
- **GTIN-13 (EAN-13)** i **GLN**: 12 cyfr i cyfra kontrolna. GLN identyfikuje podmiot lub lokalizację.
- **GTIN-14**: 13 cyfr i cyfra kontrolna; często identyfikuje karton produktów.
- **SSCC**: 17 cyfr i cyfra kontrolna identyfikujące jednostkę logistyczną, np. paletę. Pomiń identyfikator zastosowania `(00)`.

## Jak działa cyfra kontrolna GS1

Zaczynając od cyfry najbardziej po prawej stronie **przed** cyfrą kontrolną, mnożymy cyfry na przemian przez 3 i 1, a wyniki dodajemy. Dla `400638133393` suma wynosi 89. Dodanie 1 daje 90, kolejną wielokrotność dziesięciu. Jeśli suma kończy się zerem, cyfrą kontrolną jest 0.

Błąd może wystąpić na dowolnej pozycji. Przed zmianą porównaj cały numer ze źródłem. Poprawna cyfra kontrolna nie dowodzi, że numer został wydany przez GS1 ani że należy do określonej firmy.

Przed wklejeniem do arkusza ustaw format kolumny docelowej na tekst, aby zachować początkowe zera i długie numery. Użyj [generatora kodów kreskowych](/pl/tools/barcode-generator/), aby utworzyć kod, lub [parsera kodów GS1](/pl/tools/gs1-barcode-parser/), aby rozdzielić zeskanowane pola.
