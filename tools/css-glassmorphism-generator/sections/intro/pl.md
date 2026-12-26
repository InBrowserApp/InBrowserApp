## Utwórz panel z matowego szkła w CSS

Wybierz jasny lub ciemny odcień, a następnie dostosuj rozmycie i krycie na przykładowym zdjęciu lub obrazie z urządzenia. Dla karty na szczegółowym zdjęciu wypróbuj rozmycie 16 px i krycie odcienia 60%. Większe krycie zasłania więcej tła. Przy 100% panel jest nieprzezroczysty, więc zmiana rozmycia nie daje widocznego efektu.

Skopiuj CSS do arkusza stylów i dodaj `class="glass-panel"` do karty lub paska nawigacji. Odstępy wewnętrzne i układ ustaw we własnych stylach. Umieść za panelem zdjęcie lub [gradient CSS](/pl/tools/css-gradient-generator/). Obraz podglądu pozostaje w przeglądarce i nie jest częścią skopiowanego CSS.

## Dlaczego tekst jest ostry, a tło rozmyte?

Właściwość `backdrop-filter` zmienia piksele za panelem. Półprzezroczyste tło pozwala je zobaczyć, a tekst i ikony panelu pozostają ostre. Ustawienie `opacity` dla całego elementu sprawiłoby, że jego zawartość również stałaby się przezroczysta. Aby rozmyć sam obraz, użyj [generatora filtrów CSS](/pl/tools/css-filter-generator/).

Jednolity kolor nie zawiera szczegółów do rozmycia. Jeśli efektu nie widać, sprawdź, czy panel nakłada się na tło oraz czy krycie lub filtr elementu nadrzędnego nie ogranicza obszaru działania efektu. Rozmycie jest efektem wizualnym i nie ukrywa bezpiecznie poufnych treści.

## Sprawdź tło zastępcze i kontrast tekstu

Reguła zaczyna się od jednolitego tła. Przeglądarki obsługujące filtry tła stosują efekt szkła, chyba że obsługiwane ustawienie ograniczenia przezroczystości wymaga nieprzezroczystego panelu. Włącz podgląd jednolitego tła, aby porównać warianty bez zmiany kodu.

Sprawdź czytelność na najjaśniejszych i najciemniejszych obszarach, zwłaszcza gdy panel przesuwa się podczas przewijania. Dla zwykłego tekstu dąż do współczynnika kontrastu co najmniej 4,5:1. Pobierz próbkę wyświetlanego tła za tekstem i sprawdź ją za pomocą [narzędzia do sprawdzania kontrastu kolorów](/pl/tools/color-contrast-checker/).
