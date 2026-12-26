## Ile przewodu potrzeba na dipol półfalowy?

Wpisz częstotliwość docelową w MHz dla prostego dipola drutowego zasilanego pośrodku. Dwa ramiona biegną od punktu zasilania do przeciwnych końców. Długość całkowita obejmuje oba ramiona bez linii zasilającej. Dla 7,2 MHz zacznij od szacunku 65 ft (19,812 m) łącznie lub 32,5 ft (9,906 m) na ramię. Zostaw zapas przewodu na połączenia i strojenie.

Typowa reguła to `L = 468 / f`, gdzie długość całkowita jest w stopach, a częstotliwość w MHz. Pomnóż przez 0,3048, aby uzyskać metry. Ze względu na efekty końcowe przewód jest zwykle krótszy niż połowa [długości fali w wolnej przestrzeni](../wavelength-calculator/). Średnica przewodu, izolacja, wysokość i pobliskie obiekty mogą przesunąć rezonans.

## Jak dostroić dipol po pomiarze

Wybierz **Dopasuj istniejący dipol**. Wpisz obecną długość jednego ramienia i zmierzoną podstawową częstotliwość rezonansową bliską docelowej. Nie zmieniaj instalacji. Nowa długość każdego ramienia wynosi w przybliżeniu `L × f₁ / f₂`, gdzie L to obecna długość ramienia, f₁ częstotliwość zmierzona, a f₂ docelowa.

Na przykład jeśli każde ramię ma 10 m, a rezonans wynosi 7,1 MHz zamiast 7,2 MHz, skróć każdą stronę o około 13,9 cm. Jeśli rezonans jest za wysoki, wydłuż obie strony. Zagnij trochę przewodu na każdym końcu i zmierz ponownie przed trwałym odcięciem. Sam niski współczynnik fali stojącej (SWR) nie dowodzi rezonansu.

Trzymaj anteny z dala od linii energetycznych. Odłącz nadajnik przed dotknięciem przewodu.
