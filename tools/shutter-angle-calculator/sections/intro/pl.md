## Przeliczanie kąta i czasu otwarcia migawki

Wybierz liczbę klatek nagrywanych przez kamerę. Wpisz kąt migawki, aby obliczyć czas ekspozycji, albo wybierz czas otwarcia migawki i wpisz ułamek, np. `1/50`, aby obliczyć kąt. Porównanie pokazuje, jak zachować ten sam kąt po zmianie liczby klatek. Wybierz najbliższe dostępne ustawienie kamery i sprawdź rzeczywisty kąt, jeśli dokładny czas nie jest dostępny.

Obrotowa migawka kamery filmowej naświetla każdą klatkę przez otwór mierzony w stopniach. Kamery cyfrowe używają tej samej konwencji do określenia części czasu klatki, w której zbierane jest światło.

- Czas ekspozycji w sekundach = kąt migawki ÷ (360 × liczba klatek na sekundę).
- Kąt migawki = czas ekspozycji w sekundach × liczba klatek na sekundę × 360.

Przy 24 kl./s czas `1/50` s daje 172,8°. Przy 25 kl./s ten sam czas daje 180°. Kąt 360° obejmuje cały czas trwania klatki i jest górną granicą tego obliczenia. Odczyt matrycy może ograniczać najdłuższy dostępny czas ekspozycji.

## Co oznacza reguła migawki 180°?

Przy kącie 180° migawka jest otwarta przez połowę czasu każdej klatki. Przy 24 kl./s to `1/48` s, około 20,83 ms; przy 60 kl./s to `1/120` s. Jeśli nagrywasz w 120 kl./s i odtwarzasz w 24 kl./s, aby uzyskać zwolnione tempo, wpisz w kalkulatorze **120 kl./s**. Kąt 180° wymaga wtedy `1/240` s.

Mniejszy kąt ogranicza rozmycie ruchu i ilość wpadającego światła. Większy kąt zwiększa rozmycie przy tej samej liczbie klatek. Reguła 180° jest punktem wyjścia. Sprawdź obraz w rzeczywistym oświetleniu, ponieważ ściemnianie LED i lampy zasilane z sieci mogą powodować migotanie nawet przy 180°.

## Ułamkowa liczba klatek

Ustawienia 23,976, 29,97 i 59,94 kl./s używają odpowiednio `24000/1001`, `30000/1001` i `60000/1001` kl./s. Własna liczba klatek wykorzystuje wpisaną wartość. Na przykład 180° przy ustawieniu 23,976 daje około `1/47,952` s.

[Kalkulator kodu czasowego SMPTE](/pl/tools/timecode-calculator/) przelicza numery klatek na pozycje na osi czasu. Jeśli obraz jest zbyt jasny przy wybranym czasie migawki, [kalkulator filtra ND](/pl/tools/nd-filter-calculator/) pokaże, ile światła przepuszcza filtr.
