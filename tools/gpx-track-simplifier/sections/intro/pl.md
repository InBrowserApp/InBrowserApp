## Jak zmniejszyć plik GPX do 500 punktów śladu

Jeśli urządzenie GPS obsługuje 500 punktów śladu, a plik zawiera 5 000, wpisz 500 jako limit. Liczba obejmuje wszystkie ślady w pliku łącznie. Trasy i punkty nawigacyjne są oddzielne i nie wliczają się do limitu.

Przełączaj na mapie oryginalny i uproszczony ślad. Przed pobraniem sprawdź ostre zakręty, serpentyny i skrzyżowania. Jeśli linia ścina zakręt, zwiększ limit lub [podziel ślad](../gpx-track-merge-split/) na mniejsze pliki. Wyświetlana odległość biegnie poziomo między współrzędnymi i pomija przerwy między segmentami.

## Które punkty pozostają?

Narzędzie usuwa najpierw punkty niewiele wnoszące do kształtu śladu, a dopiero potem wyraźniejsze zakręty. Zachowuje pierwszy i ostatni punkt każdego segmentu. Zamknięta pętla wymaga dodatkowych punktów, aby pokazać drogę od startu i z powrotem. Minimum zależy od pliku.

Zachowane punkty zachowują pierwotne współrzędne, wysokość, znaczniki czasu i dane rozszerzeń. Usunięcie punktu usuwa też zapisane w nim tętno, kadencję i inne pomiary. Zachowaj oryginał do analizy treningu. Podsumowania urządzenia mogą nadal opisywać cały zapis.

## Czy uproszczenie ukrywa lokalizację?

Nie. Trasy, punkty nawigacyjne i metadane pozostają w pliku, a ślad nadal może ujawnić dom. Przed udostępnieniem użyj [przycinania śladu GPX](../gpx-track-trimmer/), aby usunąć początek lub koniec. Sprawdź wyeksportowany plik w [przeglądarce GPX](../gpx-viewer/).
