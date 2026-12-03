## Porównaj wzorcowe i zmierzone wartości Lab

Kalkulator Delta E 2000 pozwala sprawdzić wiele pomiarów barwy naraz, na przykład dla wydruków próbnych, próbek opakowań lub serii produkcyjnych. Otwórz plik CSV albo wklej wiersze z arkusza kalkulacyjnego. Każdy wiersz zestawia jeden wzorzec z jedną zmierzoną próbką. Oba zestawy wartości CIELAB powinny pochodzić z pomiarów wykonanych w tych samych warunkach, z tym samym iluminantem i obserwatorem standardowym.

Kliknij **Wypróbuj przykład**, żeby zobaczyć format danych. Wymagane kolumny to `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` i `measured_b`. Opcjonalną nazwę lub identyfikator wpisz w kolumnie `sample`. Kolejność kolumn jest dowolna.

## Sprawdź, czy próbki mieszczą się w granicach tolerancji

Wzór CIEDE2000 ujmuje różnice jasności, chromy i tonu barwy w jednej wartości ΔE00. Zero oznacza, że podane współrzędne Lab są identyczne. Zastosuj tolerancję ustaloną dla danego zlecenia. Dla niebieskiej pary z przykładu ΔE00 wynosi 2,0425. Przy tolerancji 2 próbka wymaga sprawdzenia, a przy tolerancji 2,1 mieści się w granicach. Do oceny używany jest wynik bez zaokrąglania. Wartość równa granicy jest dopuszczalna.

Włącz **Pokaż wiersze do sprawdzenia**, aby znaleźć próbki poza tolerancją i wiersze z danymi do poprawy. Jeśli w wierszu brakuje współrzędnych Lab lub nie da się ich odczytać, różnica barw nie jest obliczana.

## Pobierz raport różnic barw

Plik CSV zawiera wszystkie próbki, oba zestawy wartości Lab, tolerancję, wynik ΔE00 i status. Filtr zmienia wiersze widoczne na ekranie. Pobrany CSV zawsze zawiera wszystkie próbki z partii, więc możesz przesłać go dostawcy lub zachować z dokumentacją pomiarów. Dane są przetwarzane w przeglądarce.

[Uwagi dotyczące implementacji i dane testowe Sharmy, Wu i Dalala](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
