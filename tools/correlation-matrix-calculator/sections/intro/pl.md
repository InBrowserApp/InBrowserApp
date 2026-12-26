## Jak obliczyć macierz korelacji?

Skopiuj kolumny arkusza wraz z nazwami w pierwszym wierszu. Każdy wiersz powinien opisywać jedną obserwację, np. sprzedaż i pogodę tego samego dnia. Pomiń daty, identyfikatory i inne etykiety. Jeśli brakuje nagłówków, wyłącz opcję pierwszego wiersza, aby użyć nazw A, B, C itd. Przy przecinku dziesiętnym oddzielaj kolumny tabulatorami lub średnikami.

Odczytaj komórkę na przecięciu dwóch zmiennych. Dla sześciu dni z przykładu korelacja Pearsona temperatury ze sprzedażą zimnych napojów wynosi około **0,951**, a ze sprzedażą gorących **−0,922**. Macierz jest symetryczna. Na przekątnej każda kolumna jest porównywana z samą sobą.

## Pearson czy Spearman?

**Współczynnik r Pearsona** mierzy zależność liniową. Sumę iloczynów sparowanych odchyleń od odpowiednich średnich dzieli się przez pierwiastek z iloczynu dwóch sum kwadratów odchyleń. Jedna obserwacja odstająca może znacznie zmienić wynik. Sprawdź wykres rozrzutu pary zmiennych w [kalkulatorze regresji liniowej](../linear-regression-calculator/).

**Współczynnik ρ Spearmana** mierzy, jak konsekwentnie jedna zmienna rośnie lub maleje wraz ze wzrostem drugiej. Wzór Pearsona stosuje się do rang. Równe wartości otrzymują średnią rangę. W zestawieniu ze sprzedażą zimnych napojów oba dni z temperaturą 22 stopni mają rangę 4,5.

## Co oznaczają kolory i liczebności prób?

Wynik bliski +1 oznacza silną dodatnią zależność, a bliski −1 silną ujemną. Zero może ukrywać zależność krzywoliniową. Sama korelacja nie dowodzi związku przyczynowego.

Każda komórka uwzględnia tylko wiersze z obiema wartościami. Rangi są wyznaczane ponownie dla tych wierszy. Brak jednej liczby odwiedzających zmniejsza próbę dla tych par do pięciu obserwacji. Przy dwóch obserwacjach, gdy obie zmienne zmieniają wartość, wynik zawsze wynosi +1 lub −1. Sprawdź więc **n**. Korelacja ze stałą kolumną jest nieokreślona.

Skopiuj współczynniki do arkusza lub pobierz CSV. Eksport obejmuje nazwy kolumn, a wartości nieokreślone pozostają puste. Porównaj rozproszenie zmiennych za pomocą [generatora wykresów pudełkowych](../box-plot-maker/).
