## Jak otworzyć chmurę punktów lub siatkę PLY

Otwórz lub upuść plik `.ply`, aby obejrzeć go w 3D. Przeglądarka odczytuje tekstowe pliki PLY w formacie ASCII oraz pliki binarne w obu porządkach bajtów (little-endian i big-endian). Możesz wczytać chmury punktów ze skanów i siatki wielokątów wyeksportowane z programów 3D. Plik pozostaje na Twoim urządzeniu. Wypróbuj wbudowany przykład kolorowego terenu, aby obejrzeć chmurę punktów.

## Oglądanie punktów, powierzchni i kolorów

Przeciągaj, aby obrócić model. Zmieniaj powiększenie kółkiem myszy lub przez zsuwanie i rozsuwanie palców. W chmurze punktów ustaw **Rozmiar punktów**, aby łatwiej dostrzec rozproszone punkty lub rozróżnić te położone blisko siebie. Rozmiar punktów dotyczy podglądu na ekranie. W przypadku siatki możesz przełączyć się na widok szkieletowy lub zmierzyć odległość między dwoma punktami na powierzchni.

Pliki PLY mogą zapisywać osobny kolor RGB dla każdego punktu lub wierzchołka siatki. Przeglądarka używa tych kolorów, jeśli są zapisane w pliku. Standardowa geometria PLY zapisuje współrzędne i może opisywać ściany wielokątne łączące wierzchołki. Przeglądarka dzieli te wielokąty na trójkąty do wyświetlenia.

## Liczba elementów i wymiary

**Punkty** to liczba pozycji w chmurze punktów. Dla siatki **Wierzchołki** to liczba wierzchołków z pliku, a **Trójkąty** to liczba trójkątów w wyświetlanej siatce. Wymiary całkowite wyznaczono ze współrzędnych z pliku. PLY nie definiuje standardowej jednostki długości, więc do odczytania wymiarów użyj jednostki z ustawień skanera lub eksportu.

Siatkę zapisaną jako STL możesz otworzyć w narzędziu [Przeglądarka plików STL](../stl-viewer/).
