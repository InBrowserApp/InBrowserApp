## Dopasuj czułość myszy między grami

Wybierz grę, w którą teraz grasz, i wpisz czułość oraz DPI myszy. Pozostaw nowe DPI puste, aby zachować obecne ustawienie myszy. Wyniki pokazują czułość dla każdej gry przy wybranym DPI. Skopiowana wartość używa kropki dziesiętnej, nawet jeśli przeglądarka wyświetla przecinek.

Na przykład przy 800 DPI czułość `0.33` w VALORANT odpowiada `1.05` w Counter-Strike 2 (CS2) i `3.5` w Overwatch 2. We wszystkich trzech grach pełny obrót wymaga ruchu myszy o około 49,48 cm. Zmiana na 1600 DPI zmniejsza ustawienie CS2 o połowę, do `0.525`.

## Jak zmierzyć cm/360°

Na terenie treningowym wyceluj bez przybliżenia w stały punkt. Zaznacz pozycję myszy, przesuń ją poziomo, aż po pełnym obrocie znów zobaczysz ten sam punkt, i zmierz ruch w centymetrach. Wybierz opcję zmierzonej odległości i wpisz ją oraz planowane DPI. Ta metoda działa również, gdy gry początkowej nie ma na liście.

## Dlaczego takie samo eDPI może dawać inne odczucia

Yaw to kąt poziomego obrotu w stopniach na impuls myszy przy czułości 1. Używane tu wartości domyślne to `0.07` dla VALORANT, `0.0066` dla Overwatch 2 i `0.022` dla CS2, Apex Legends oraz Team Fortress 2 (TF2). Ponieważ cal to 2,54 cm, wzór to `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)`. [Kalkulator eDPI](../edpi-calculator/) porównuje ustawienia w obrębie jednej gry, gdzie yaw pozostaje takie samo.

Szacunki zakładają liniowe wejście i domyślną skalę poziomą. Akceleracja myszy, własne yaw i celowanie przez przyrządy mogą zmienić wynik. Inne [pole widzenia](../gaming-fov-calculator/) zmienia pozorną szybkość ruchu obrazu. Jeśli gra zaokrągla lub ogranicza ustawienie, użyj najbliższej dostępnej wartości i sprawdź pełny obrót w treningu.
