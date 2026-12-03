## Jak odczytać dane z obrazu wykresu

Digitalizacja wykresów przydaje się, gdy publikacja naukowa zawiera wykres X–Y, a dane źródłowe są niedostępne. Narzędzie wyznacza przybliżone współrzędne X i Y punktów zaznaczonych na wykresie liniowym lub punktowym. Możesz ich użyć do odtworzenia wykresu, porównania wyników lub sprawdzenia modelu.

1. Otwórz obraz jednego wykresu z czytelnymi opisami osi. Jeśli wykres znajduje się w pliku PDF, zrób zrzut ekranu obejmujący obie osie.
2. Wybierz osobno skalę liniową lub logarytmiczną dla każdej osi. Zaznacz X1 i X2 na osi poziomej oraz Y1 i Y2 na osi pionowej. Następnie wpisz liczbę podaną przy każdej kresce podziałki. Dla większej dokładności wybierz kreski znacznie od siebie oddalone.
3. Kliknij **Zacznij zaznaczać punkty**. Klikaj w środki znaczników na wykresie punktowym albo zaznaczaj wybrane miejsca wzdłuż linii w potrzebnych odstępach. Powiększ fragmenty z dużą liczbą szczegółów i usuń z tabeli omyłkowo zaznaczone punkty.
4. Kliknij **Pobierz CSV**. Plik zawiera kolumny `x` i `y`, a wiersze są zapisane w kolejności zaznaczania punktów. Jeśli użyjesz tych danych, zanotuj jednostki na osiach i wskaż wykres źródłowy.

## Jak rozpoznać oś logarytmiczną

Jeśli wartości 0, 10, 20 i 30 leżą w równych odstępach, skala jest liniowa. Równe odstępy między wartościami 1, 10, 100 i 1000 wskazują na skalę logarytmiczną. Podczas kalibracji wpisuj wartości podane na osi, na przykład 100. Na skali logarytmicznej punkt w połowie odległości między 10 a 100 ma wartość około 31,6. Skale można łączyć, na przykład ustawić liniową na osi X i logarytmiczną na osi Y.

## Od czego zależy dokładność digitalizacji?

Użyj ostrego obrazu i ustaw znaczniki kalibracji na środku oddalonych od siebie kresek podziałki. Żeby szybko sprawdzić kalibrację, zaznacz przecięcie linii siatki o znanych współrzędnych. Usuń ten punkt przed pobraniem pliku. Jeśli linie lub znaczniki różnych serii nachodzą na siebie, zapisz każdą serię w osobnym pliku CSV. Wynik przybliża wartości widoczne na wykresie. O zgodności z oryginalnymi pomiarami decydują rozdzielczość obrazu, grubość linii i dokładność zaznaczania punktów.
