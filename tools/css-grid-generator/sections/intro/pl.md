## Utwórz układ CSS Grid

Zacznij od układu strony, siatki kart lub pustej siatki. Ustaw liczbę kolumn i wierszy, a następnie dopasuj odstępy między nimi. W sekcji **Wymiary wierszy i kolumn** ustaw osobno szerokość każdej kolumny i wysokość każdego wiersza. Na przykład przy panelu bocznym o szerokości `12rem` kolumna treści o szerokości `1fr` zajmie pozostałą przestrzeń.

## Rozmieść elementy w nazwanych obszarach siatki

Wybierz pustą komórkę, a następnie przeciwległy narożnik prostokąta. Wybierz tę samą komórkę dwa razy, aby użyć tylko jednej komórki. Wybierz istniejący obszar, aby zmienić jego nazwę lub go usunąć. Wygenerowany CSS używa `grid-template-areas` w kontenerze i `grid-area` w każdym elemencie. Komórki o tej samej nazwie muszą tworzyć prostokąt, więc nowy obszar wymaga wolnych komórek.

## Skopiuj CSS i HTML do projektu

Skopiuj CSS do arkusza stylów, a HTML do strony lub komponentu. Wygenerowane nazwy klas przypisują elementy do ich obszarów. Zastąp tekst przykładowy własną treścią. Użyj jednostek takich jak `fr`, `rem` i `%` lub wymiaru takiego jak `minmax(8rem, 1fr)`, aby układ dopasowywał się do kontenera.

## Jak działają wymiary i odstępy

Ścieżka siatki (track) to przestrzeń zajmowana przez jeden wiersz lub jedną kolumnę. Ścieżka z jednostką `fr` otrzymuje część pozostałej przestrzeni, a `auto` pozwala dopasować jej wymiar do treści. Odstęp oddziela sąsiednie ścieżki. Aby dodać wolne miejsce wokół całej siatki, ustaw wewnętrzny odstęp kontenera.
