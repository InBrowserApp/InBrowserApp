## Jak zmierzyć ścieżkę SVG

Skopiuj tekst z atrybutu `d` pojedynczego elementu `<path>` i wklej go bez otaczających cudzysłowów. Przeglądarka szacuje całkowitą długość w lokalnych jednostkach użytkownika SVG za pomocą `getTotalLength()`. Podgląd skaluje się do widoku bez zmiany pomiarów. Obwiednia podaje geometryczny zakres przed uwzględnieniem szerokości obrysu, znaczników i przekształceń.

Wypróbuj `M0 0 H3 V4 Z`. Pierwsze dwa boki mają 3 i 4 jednostki. Polecenie zamknięcia `Z` dodaje przekątną o długości 5 jednostek, więc obwód wynosi 12. Usuń `Z`, a długość spadnie do 7.

## Znajdowanie punktu na krzywej

Przesuń suwak, aby umieścić znacznik na wybranym procencie całkowitej długości. Przy 50% zamkniętego trójkąta znacznik znajduje się 6 jednostek od początku w punkcie `(3, 3)`. Na krzywej Béziera połowa odległości może różnić się od punktu o parametrze 0,5. Przeglądarka używa `getPointAtLength()`. Nowe polecenie przesunięcia rozpoczyna osobną podścieżkę. Przerwa nie dodaje długości, więc znacznik może przeskoczyć.

## Użycie długości do animacji obrysu

Dla jednej ciągłej ścieżki ustaw `stroke-dasharray` i `stroke-dashoffset` na skopiowaną długość, a następnie animuj przesunięcie do zera za pomocą [klatek kluczowych CSS](/pl/tools/css-animation-generator/). Użyj wartości bez jednostek. Jeśli element ustawia `pathLength`, użyj zadeklarowanej skali dla wartości kresek. Każda podścieżka rozpoczyna wzór kresek od nowa.

Ta sama ścieżka może wyglądać na większą lub mniejszą zależnie od viewBox, rozmiaru CSS i przekształceń. Jednostka użytkownika nie musi odpowiadać pikselowi ekranu. Sprawdź całą grafikę w [przeglądarce SVG](/pl/tools/svg-viewer/). Oszacowania krzywych i łuków mogą się nieznacznie różnić między przeglądarkami.
