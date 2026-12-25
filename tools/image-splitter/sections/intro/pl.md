## Jak podzielić zdjęcie na osobne obrazy?

Wybierz plik PNG, JPEG lub WebP bez animacji, przeciągnij go na stronę albo wklej zrzut ekranu. Ustaw liczbę wierszy i kolumn. Podgląd zmienia się od razu. Siatka może mieć do 10 wierszy i 10 kolumn.

- Do **panoramy lub karuzeli** wybierz jeden wiersz i trzy kolumny. Ze zdjęcia o wymiarach 3240 × 1080 pikseli otrzymasz trzy kwadraty o boku 1080 pikseli.
- Aby podzielić **długi zrzut ekranu** na górną i dolną połowę, ustaw jedną kolumnę i dwa wiersze.
- Aby uzyskać **siatkę dziewięciu zdjęć**, ustaw trzy wiersze i trzy kolumny.

Wybierz część, aby sprawdzić jej dokładne wymiary w pikselach i pobrać ją w formacie PNG. Archiwum ZIP zawiera wszystkie części, ponumerowane od lewej do prawej w każdym wierszu, począwszy od góry. Numery i linie siatki są widoczne tylko na podglądzie.

## Co się stanie, gdy wymiary obrazu nie dzielą się bez reszty?

Obraz zachowuje pierwotną rozdzielczość. Linie cięcia przebiegają między pikselami, dlatego wymiary sąsiednich części mogą się różnić o jeden piksel. Na przykład po podziale zdjęcia o szerokości 1000 pikseli na trzy kolumny otrzymasz części o szerokościach 333, 334 i 333 pikseli. Każdy piksel trafia do dokładnie jednej części.

Jeśli wszystkie części mają mieć takie same wymiary, najpierw [przytnij obraz](/tools/image-cropper/). Dobierz szerokość podzielną przez liczbę kolumn i wysokość podzielną przez liczbę wierszy. Do wyodrębnienia grafik z gier z uwzględnieniem odstępów lub marginesów użyj [narzędzia do tworzenia i dzielenia arkuszy sprite’ów](/tools/sprite-sheet-tool/).

## Jakość plików i prywatność

Obraz pozostaje w przeglądarce. Format PNG zachowuje przezroczystość i pozwala uniknąć ponownej kompresji JPEG. Pliki mogą być większe od oryginalnego pliku JPEG. Limity dla obrazu źródłowego to 50 MiB i 40 megapikseli. Bardzo duże części mogą przekraczać maksymalne wymiary obszaru rysowania w przeglądarce. Jeśli chcesz ułożyć kilka zdjęć na jednym obrazie, użyj [narzędzia do łączenia obrazów](/tools/image-combiner/).
