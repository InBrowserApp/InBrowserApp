## Jak utworzyć powtarzające się tło CSS

Wybierz wzór i dostosuj odstęp. W przypadku kropek zmień średnicę, a w przypadku siatki lub pasków — grubość linii. Użyj próbek kolorów lub wklej kolory szesnastkowe. Skopiuj CSS i umieść deklarację w regule takiej jak `.card { … }`.

Na przykład wybierz siatkę, ustaw odstęp na 24 px, a grubość linii na 1 px. Wynik przypomina papier milimetrowy z liniami co 24 piksele CSS w obu kierunkach. Podwojenie odstępu do 48 px pozostawia linie równie cienkie.

## Jak wzory się powtarzają?

Gradient radialny tworzy kropkę. Kropki z przesunięciem wykorzystują dwie przesunięte warstwy. Dwa prostopadłe gradienty liniowe tworzą siatkę. Paski powtarzają się wzdłuż osi gradientu, więc zmiana kąta zmienia też ich kierunek. Szachownica wykorzystuje gradient stożkowy z czterema ćwiartkami. Kwadrat 16 px potrzebuje kafelka 32 × 32 px, aby powtórzyć oba kolory.

Przeglądarka rysuje te wzory bez pobierania obrazu. Skrócona właściwość `background` zastępuje wcześniejsze ustawienia tła tego samego elementu. Aby uzyskać płynne przejście kolorów, wypróbuj [generator gradientów CSS](../css-gradient-generator/).

## Czy można umieścić wzór na zdjęciu?

Wybierz przezroczyste tło, aby odstępy pozostały przezroczyste. Podgląd pokazuje wzór na jasnej i ciemnej powierzchni. Do CSS trafia tylko wzór. Aby zachować istniejące zdjęcie, umieść wzór w osobnym elemencie nakładki nad nim.

Użyj [próbnika kolorów](../color-picker/), aby dopasować kolor marki. W przypadku tekstu na wzorze [sprawdź kontrast](../color-contrast-checker/) z obydwoma kolorami. Jednolite tło za tekstem może pomóc, gdy jeden z kolorów jest zbyt podobny do koloru tekstu.
