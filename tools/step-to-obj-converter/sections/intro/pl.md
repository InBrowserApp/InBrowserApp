## Konwertowanie pliku STEP lub STP na Wavefront OBJ

Kliknij **Otwórz plik** lub upuść model `.step` albo `.stp` w obszarze konwertera. Jeśli konwertujesz zespół, najpierw wyeksportuj go jako jeden plik STEP zawierający wszystkie części. Kliknij **Wypróbuj przykład**, aby przekonwertować model wspornika montażowego. Następnie pobierz plik `.obj` i otwórz go w [przeglądarce plików OBJ](../obj-viewer/) lub w swoim programie do modelowania 3D. Konwersja odbywa się lokalnie w przeglądarce.

## Zachowanie położenia części, skali i osi

Format OBJ zapisuje współrzędne bez jednostek. Ten konwerter podaje je w milimetrach, więc długość krawędzi mierzącej 60 mm jest w pliku OBJ zapisana jako 60. Przy importowaniu pliku wybierz milimetry. Jeśli projekt korzysta z metrów, odpowiednio przeskaluj model. Konwersja zachowuje osie modelu STEP i położenie części. Jeśli program wymaga wskazania osi pionowej, wybierz oś zgodną z orientacją modelu źródłowego.

## Co zostaje przeniesione do pliku OBJ?

Konwerter dzieli obsługiwane powierzchnie CAD na trójkąty, zapisuje eksportowane części jako nazwane obiekty i dodaje wektory normalne wierzchołków, jeśli są dostępne. Zakrzywione powierzchnie są zastępowane trójkątami. Zachowaj plik STEP, aby móc edytować oryginalną geometrię CAD i wykonywać na niej pomiary. Plik `.obj` zawiera geometrię. Aby zapisać obsługiwane kolory brył i ścian w jednym pliku, użyj [konwertera STEP na GLB](../step-to-glb-converter/).
