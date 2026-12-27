## Jak uzyskać efekt rastra?

Otwórz statyczny obraz PNG, JPEG lub WebP albo wypróbuj zdjęcie z misji Apollo 11. Odstęp **12 px** i czarna farba na białym papierze dają efekt druku gazetowego. Na plakacie komiksowym sprawdzi się granat na jasnożółtym tle. Mocny kontrast uwydatnia główny motyw.

Przed pobraniem wybierz **Rzeczywisty rozmiar**. W pomniejszonym podglądzie punkty mogą wyglądać na szare lub tworzyć faliste pasy (morę). PNG zachowuje oryginalne wymiary w pikselach. Przy obliczaniu średniego pokrycia farbą w komórce przezroczyste piksele mają wartość zero. Mimo to punkt rastra w tej samej komórce może je zakryć.

## Jak dobrać odstęp między punktami?

Na szerokości 1200 px mieści się 100 punktów co 12 px lub 50 co 24 px. Mniejszy odstęp pozwala zachować szczegóły twarzy i liter, a większy uwidacznia raster z daleka. Jeśli liczą się końcowe wymiary, najpierw [zmień rozmiar obrazu](../image-resizer/).

Średnia jasność każdej komórki decyduje o tym, jak daleko od środka sięga farba. W jasnych miejscach widać więcej papieru. Przy średniej szarości farba pokrywa około połowy komórki. W głębokim cieniu punkty mogą się stykać, a na brzegach kolory mogą się mieszać.

## Raster czy dithering?

Punkty rastra mają różną wielkość i leżą na regularnej siatce. [Czarno-biały dithering](../image-dithering/) rozprasza czarne i białe piksele, aby oddać szarości na ekranach monochromatycznych. Płynne przejścia bez punktów uzyskasz w [generatorze obrazu dwutonowego](../duotone-image-generator/).

Wynikiem jest nieprzezroczysty plik PNG do projektów graficznych. Narzędzie nie tworzy osobnych płyt CMYK ani nie ustawia liniatury rastra do druku.
