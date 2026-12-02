## Konwertowanie pliku PLY na STL lub OBJ

Kliknij **Otwórz plik PLY** lub upuść plik `.ply` w formacie ASCII albo binarnym. W polu **Format wyjściowy** wybierz STL lub OBJ, a następnie pobierz przekonwertowany plik. Kliknij **Wypróbuj przykład**, aby przekonwertować niewielką rampę zbudowaną ze ścian wielokątnych. Możesz zmieniać format wyjściowy bez ponownego otwierania pliku źródłowego. Konwersja odbywa się lokalnie w przeglądarce.

## Wybór formatu dla modelu

Wybierz STL, jeśli chcesz otworzyć siatkę powierzchni w programie do przygotowywania wydruku 3D. Konwerter dzieli ściany wielokątne na trójkąty i zapisuje binarny plik STL. Jeśli chmura punktów nie zawiera ścian, wybierz OBJ, aby zachować punkty, a następnie otwórz plik w programie obsługującym punkty w formacie OBJ. Aby uzyskać siatkę do druku z chmury punktów, najpierw odtwórz powierzchnię za pomocą odpowiedniego narzędzia.

## Co dzieje się ze skalą, wektorami normalnymi i kolorami?

Oba formaty zachowują osie i skalę współrzędnych pliku źródłowego. Jeśli współrzędne PLY są podane w milimetrach, wybierz milimetry przy importowaniu wyniku w kolejnym programie. STL zapisuje współrzędne z pojedynczą precyzją oraz zawiera ściany i ich wektory normalne. OBJ zapisuje geometrię powierzchni i wektory normalne wierzchołków, jeśli zawiera je plik PLY. Wynik zawiera geometrię. Aby sprawdzić oryginalne kolory, otwórz plik źródłowy w [przeglądarce plików PLY](../ply-viewer/).
