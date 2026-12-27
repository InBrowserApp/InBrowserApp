## Jak zmienić czas migawki bez przyciemniania zdjęcia

Zacznij od poprawnie wyglądającego zdjęcia. Przy f/8, 1/125 s i ISO 100 biegacz może być rozmyty. Wybierz ISO jako obliczaną wartość, zachowaj f/8 i ustaw czas 1/500 s. Krótsza ekspozycja wpuszcza jedną czwartą światła. Zwiększenie ISO do 400 przywraca podobną jasność, ale może uwidocznić szum.

Można też zachować ISO 100 i otworzyć przysłonę do f/4. Wpada wtedy cztery razy więcej światła na sekundę, a głębia ostrości maleje. Wypróbuj [symulator głębi ostrości](../depth-of-field-simulator/), aby zobaczyć, jaka część sceny pozostanie ostra.

## Jak obliczana jest równoważna ekspozycja

Dla niezmiennej sceny kalkulator utrzymuje `t × ISO / N²` na stałym poziomie. Tutaj `t` to czas migawki w sekundach, a `N` to liczba przysłony. ISO zmienia sposób oddania zarejestrowanego światła przez aparat. Nie zwiększa światła docierającego do matrycy.

Referencyjna wartość ekspozycji znormalizowana do ISO 100 to `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Zmiana o jeden stopień podwaja lub zmniejsza o połowę jasność.

## Dlaczego najbliższe ustawienie się różni?

Pokrętła aparatu używają zaokrąglonych oznaczeń, takich jak f/5,6. Kalkulator używa pokazanych liczb, a następnie wybiera najbliższe typowe ustawienie, porównując stopnie. Dodatnia różnica oznacza jaśniejsze zdjęcie, a ujemna ciemniejsze. Aparat i obiektyw mogą oferować mniejszy zakres.

Nie zmieniaj oświetlenia ani filtrów. Do długiej ekspozycji z nowym filtrem szarym użyj [kalkulatora filtra ND](../nd-filter-calculator/).
