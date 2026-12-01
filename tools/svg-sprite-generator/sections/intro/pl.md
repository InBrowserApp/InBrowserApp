## Połącz ikony SVG w jeden sprite

Wybierz co najmniej dwa pliki SVG lub wypróbuj przykład. Generator umieszcza każdą ikonę w elemencie `<symbol>` i nadaje jej unikalny identyfikator na podstawie nazwy pliku. Zachowuje viewBox oraz proporcje każdej ikony, a także zmienia odwołania wewnętrzne, dzięki czemu każda ikona zachowuje własne gradienty, maski i ścieżki przycinania. Sprawdź podgląd i usuń zbędne ikony.

## Pobierz sprite i użyj ikon w HTML

Pobierz plik `sprite.svg` i umieść go w tej samej witrynie co strona HTML. Przycisk „Kopiuj HTML” obok ikony kopiuje element `<svg>` z odwołaniem `<use>`, na przykład `sprite.svg#home`. Dostosuj ścieżkę do pliku oraz szerokość i wysokość ikony do swojej strony. Skopiowany kod traktuje ikonę jako dekorację. Jeżeli ikona sama przekazuje informację, dodaj etykietę tekstową do zewnętrznego elementu SVG i usuń atrybut `aria-hidden`.

## Przygotuj pliki SVG do zestawu ikon

Użyj samodzielnych ikon SVG z atrybutem `viewBox` lub z określonymi wymiarami. Statyczne reguły CSS można przenieść do atrybutów stylu poszczególnych elementów. Jeśli wygląd ikony zależy od zapytań o media lub interakcji, zastąp te reguły statycznymi atrybutami SVG albo stylami w elementach przed dodaniem pliku. Generator pomija skrypty, metadane edytorów i osadzony HTML. Przetwarzanie plików odbywa się w przeglądarce.
