## Jak ustawić belkę o przekroju prostokątnym?

Pełny prostokąt o szerokości 50 mm i wysokości 100 mm ma pole 5 000 mm². Jego moment bezwładności względem osi poziomej wynosi około 4 166 667 mm⁴. Po położeniu go na boku pole pozostaje takie samo, ale moment względem osi poziomej spada do około 1 041 667 mm⁴. Przy tym samym materiale belka ustawiona pionowo ma czterokrotnie większą sztywność na zginanie względem tej osi.

Wybierz przekrój i wpisz jego **wymiary zewnętrzne** w jednej jednostce. Dla rury podaj grubość jednej ścianki. Dla dwuteownika użyj pełnej szerokości półki i wysokości całkowitej wraz z obiema półkami. Rysunek przedstawia poziomą oś x i pionową oś y przechodzące przez środek ciężkości przekroju.

## Jak obliczyć Ix i Iy

Moment bezwładności przekroju uwzględnia każdą małą część pola z wagą równą kwadratowi jej odległości od osi. Materiał położony daleko od osi ma większy udział w wyniku. Dlatego dwuteowniki mają szerokie półki. Jednostką wyniku jest jednostka długości do czwartej potęgi. Masowy moment bezwładności opisuje opór wobec przyspieszenia kątowego i wymaga informacji o masie.

- Dla prostokąta o szerokości b i wysokości h mamy `Ix = b h³ / 12` oraz `Iy = h b³ / 12`.
- Dla pełnego koła o średnicy D mamy `Ix = Iy = π D⁴ / 64`.
- Dla rury odejmij środkowy otwór od kształtu zewnętrznego. Aby wyznaczyć otwór, odejmij od każdego wymiaru zewnętrznego dwukrotność grubości ścianki.
- Dla symetrycznego dwuteownika odejmij dwa boczne otwory od obejmującego je prostokąta, uwzględniając ich odległości od osi y.

## Co mówi wskaźnik wytrzymałości przekroju?

Podziel moment bezwładności przekroju przez odległość do najbardziej oddalonego włókna. Dla tych symetrycznych przekrojów `Sx = 2 Ix / h` oraz `Sy = 2 Iy / b`. Dla koła użyj średnicy w obu wymiarach. Przy prostym zginaniu sprężystym względem jednej osi głównej wartość maksymalnego naprężenia zginającego wynosi `|M| / S`. Moment w N·mm podzielony przez wskaźnik w mm³ daje N/mm², co odpowiada MPa.

Użyj [kalkulatora reakcji belki](../beam-reaction-calculator/), aby wyznaczyć siły podporowe przed obliczeniem momentów zginających. Dla rzeczywistych profili walcowanych sprawdź promienie naroży i zaokrągleń w tabelach producenta. Sama geometria nie wystarcza do ustalenia bezpiecznego obciążenia.
