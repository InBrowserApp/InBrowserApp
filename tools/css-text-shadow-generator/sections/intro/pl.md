## Jak dodać cień do tekstu

Wybierz miękki cień, poświatę lub efekt warstwowy. Wpisz nagłówek i dopasuj kolor tekstu i tła do strony. Podgląd używa tych kolorów, ale **Kopiuj CSS** kopiuje tylko deklarację `text-shadow`. Wklej ją do reguły CSS nagłówka.

`text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` umieszcza czarny cień 3 piksele pod literami, z promieniem rozmycia 6 pikseli i kryciem 30%. Pierwsze przesunięcie działa w prawo, drugie w dół. Wartości ujemne przesuwają w lewo lub w górę. Zerowe rozmycie daje ostrą krawędź.

## Łączenie cieni dla poświaty lub ostrej krawędzi

Dodaj maksymalnie cztery warstwy i wybierz warstwę do edycji. Pierwszy cień na liście oddzielonej przecinkami znajduje się przed pozostałymi, za tekstem. Przesuń warstwę do przodu, aby znalazła się bliżej liter w kolejności rysowania.

Dla poświaty ustaw oba przesunięcia na zero i połącz wąski, jasny cień z szerszym, miękkim. Dla efektu warstwowego użyj zerowego rozmycia i zwiększ oba przesunięcia w każdej kolejnej warstwie. Sprawdź czytelność w docelowym rozmiarze.

## Cień tekstu czy elementu?

`text-shadow` podąża za literami i nie ma promienia rozprzestrzeniania ani opcji inset. Aby zacienić prostokątny obszar za tekstem, użyj narzędzia [Generator cienia elementu CSS](/pl/tools/css-box-shadow-generator/).
