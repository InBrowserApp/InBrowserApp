## Jak porównać dwa pliki binarne

Wybierz oba pliki i kliknij **Porównaj pliki**. Możesz porównywać archiwa, obrazy oprogramowania układowego, wyeksportowane dane i inne pliki. Narzędzie odczytuje odpowiadające sobie pozycje bajtów blokami i zlicza wszystkie różnice. Oba pliki są odczytywane w przeglądarce i pozostają na urządzeniu.

## Odczytywanie przesunięć i bajtów szesnastkowych

Przesunięcie liczy się od zera na początku każdego pliku. Na przykład `0x00000010` to przesunięcie 16, czyli siedemnasty bajt. Jeśli na tej samej pozycji pierwszy plik zawiera `7F`, a drugi `80`, jest to jedna różniąca się pozycja bajtu. Tabela pokazuje kolejno maksymalnie pierwsze 64 różnice, a suma obejmuje wszystkie różniące się pozycje.

## Porównywanie plików o różnej długości

Gdy jeden plik jest krótszy, tabela pokazuje **Koniec pliku** na pozycjach poza jego długością. Jeśli plik o długości 100 bajtów jest identyczny z pierwszymi 100 bajtami pliku o długości 104 bajtów, pierwsza różnica znajduje się na przesunięciu 100, a łącznie są cztery różnice. Porównanie używa tych samych przesunięć, więc wstawiony bajt może przesunąć resztę pliku i spowodować wiele późniejszych różnic.
