## Jak zmniejszyć liczbę trójkątów w siatce STL lub OBJ

Otwórz lub upuść plik `.stl` w formacie ASCII albo binarnym lub plik `.obj` zawierający ściany wielokątne. Ustaw **Odsetek trójkątów do zachowania** i kliknij **Uprość siatkę**. Cel 20% oznacza zachowanie mniej więcej jednej piątej trójkątów. To może ułatwić udostępnienie szczegółowego skanu lub wczytanie modelu z wieloma wielokątami do programu do cięcia albo edytora.

Narzędzie scala krawędzie w granicach dopuszczalnego odchylenia kształtu i zachowuje brzegi otwartych powierzchni. Cel jest orientacyjny. Cienkie elementy, ostre narożniki i krawędzie brzegowe mogą wymagać większej liczby trójkątów. Porównaj liczbę trójkątów przed i po uproszczeniu, aby sprawdzić, ile geometrii usunięto.

## Jak porównać kształt przed pobraniem

Przełączaj się między widokami **Oryginał** i **Wersja uproszczona**, aby obejrzeć model pod tym samym kątem. Włącz **Widok szkieletowy**, aby zobaczyć, gdzie zmniejszyła się liczba trójkątów. Obróć model i sprawdź ważne elementy, takie jak małe otwory, krawędzie i obrys zeskanowanej części.

Zapisz wynik jako STL lub OBJ w układzie współrzędnych oryginalnego pliku. Plik OBJ zawiera geometrię trójkątów. Przypisania materiałów, współrzędne UV i tekstury są pomijane. Model jest przetwarzany na Twoim urządzeniu. Aby sprawdzić siatkę pod kątem otworów lub innych problemów z topologią, otwórz narzędzie [Analiza objętości i topologii siatki](/tools/mesh-inspector/).
