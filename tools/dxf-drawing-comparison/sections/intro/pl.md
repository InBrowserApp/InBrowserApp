## Porównanie dwóch wersji rysunku DXF

Otwórz albo upuść wcześniejszy plik DXF w formacie ASCII w polu **Rysunek pierwotny**, a późniejszy w polu **Rysunek zmieniony**. Porównanie rozpocznie się po wybraniu obu plików. Użyj pary przykładowych plików, aby zobaczyć wersję płytki montażowej z przesuniętym otworem i dodanym rowkiem. Oba rysunki są przetwarzane na Twoim urządzeniu.

## Odczytywanie różnic na nakładce

Dodana geometria jest zielona, usunięta ma czerwony przerywany obrys, a identyczna jest szara. Ukryj poszczególne grupy, aby lepiej zobaczyć nakładające się zmiany. Powiększ i przeciągnij rysunek, aby sprawdzić szczegóły, lub wybierz **Pokaż cały rysunek**, aby wrócić do pełnego widoku. W sekcji **Zmiany według warstw** znajdziesz warstwy, w których wprowadzono zmiany. Zliczane są wyświetlane kształty i odcinki. Na jeden obiekt CAD może przypadać kilka odcinków.

## Wyrównanie wersji rysunku

Nakładka korzysta z początku układu współrzędnych obszaru modelu i współrzędnych rysunku. Gdy jednostki są określone w obu plikach, narzędzie uwzględnia ich skalę. Jeśli w którymkolwiek pliku brakuje jednostki, współrzędne są porównywane bez przeliczania, tak jakby oba rysunki używały tej samej jednostki. Po przesunięciu lub obróceniu części jej poprzednia geometria pojawia się jako usunięta, a nowa jako dodana.

Porównanie obejmuje widoczną, obsługiwaną geometrię 2D w obszarze modelu, w tym linie, krzywe, bloki, wypełnienia oraz opisy wyświetlane jako kontury. Układy obszaru papieru i odnośniki zewnętrzne sprawdź w programie CAD. Otwórz pojedynczy rysunek w [przeglądarce plików DXF](../dxf-viewer/) lub użyj [konwertera DWG na DXF](../dwg-to-dxf-converter/), aby przed porównaniem przekonwertować rysunek AutoCAD.
