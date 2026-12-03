## Sprawdź font na tekście, którego użyjesz

Znajdź brakujące znaki chińskie, japońską kanę, znaki diakrytyczne i symbole, zanim zatwierdzisz wydruk próbny lub opublikujesz font na stronie. Otwórz jeden plik TTF, OTF, WOFF lub WOFF2 i wklej ostateczny tekst. Narzędzie odczytuje font i tekst w przeglądarce.

## Znajdź i skopiuj brakujące znaki

Użyj przycisku **Wybierz plik fontu**, aby otworzyć docelowy plik. Może to być na przykład podzbiór fontu WOFF2 używany na stronie. Wklej treść w polu **Tekst do sprawdzenia** lub wybierz **Wstaw przykładowy tekst**, aby wypróbować różne systemy pisma i symbole.

Każdy brakujący znak pojawia się na liście raz, z punktem kodowym Unicode oraz liczbą wystąpień. Wybierz **Kopiuj brakujące znaki**, aby sprawdzić drugi font lub udostępnić listę projektantowi. Na przykład jeśli znak `漢` występuje dwukrotnie, a font nie przypisuje mu glifu, wynik pokaże `U+6F22` i dwa wystąpienia.

## Jak odczytać wynik i rozpoznać użycie fontu zastępczego

Narzędzie wyszukuje punkty kodowe Unicode w tablicy odwzorowania znaków wybranego fontu. Pomija spacje, znaki sterujące i znaki domyślnie ignorowane, takie jak selektory wariantów. Łączący znak diakrytyczny jest sprawdzany jako osobny punkt kodowy, gdy występuje w tekście oddzielnie.

Przeglądarka lub edytor może wyświetlić brakujący znak za pomocą fontu zastępczego. Skorzystaj z raportu, aby znaleźć takie braki, a następnie obejrzyj próbkę w docelowym układzie. Sprawdź ligatury, sekwencje emoji, warianty i inne efekty kształtowania glifów.
