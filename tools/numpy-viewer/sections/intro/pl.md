## Jak otworzyć plik NPY lub NPZ online

Wybierz plik NumPy `.npy` lub `.npz` albo upuść go w obszarze przeglądarki. Plik NPY zawiera jedną tablicę. Plik NPZ to archiwum ZIP z tablicami NPY. W menu możesz przełączać się między nazwanymi tablicami w pliku NPZ, również w archiwach utworzonych za pomocą `numpy.savez_compressed`.

## Jak sprawdzić kształt tablicy, typ danych i wartości

Kształt podaje długość każdej osi. Na przykład `[6, 4]` oznacza sześć wierszy i cztery kolumny. Przeglądarka pokazuje typ danych (dtype) w postaci zapisanej w pliku. W podglądzie możesz sprawdzić wybrane wartości. Indeksy zaczynają się od zera, a elementy są wyświetlane w zadeklarowanej kolejności zapisu C lub Fortran.

## Obsługiwane formaty i typy danych

Przeglądarka odczytuje pliki NPY w wersjach 1, 2 i 3. Podgląd obejmuje standardowe liczby całkowite, zmiennoprzecinkowe i zespolone, wartości logiczne oraz ciągi o stałej długości. Nagłówki zawierają też metadane tablic o typie strukturalnym oraz tablic obiektów Pythona. Podgląd działa lokalnie w przeglądarce i obejmuje ograniczoną część wybranej tablicy. Obiekty Pythona zapisane przy użyciu pickle pozostają w postaci zserializowanej.

[Specyfikacja formatu NPY w NumPy](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Dokumentacja NumPy dotycząca archiwów NPZ](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
