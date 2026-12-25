## Zamień zdjęcie w czarne i białe punkty

Wybierz nieruchomy plik PNG, JPEG lub WebP albo wypróbuj przykład. Zacznij od **100%**, aby zachować cieniowanie twarzy i nieba. Zmniejsz siłę, aby uzyskać czystsze kontury logo. Przy **0%** jeden próg jasności zamienia każdy piksel na czarny lub biały.

Porównaj wynik z oryginałem i przełącz na rzeczywisty rozmiar, aby obejrzeć układ punktów. Dopasowany podgląd może wyglądać na szary, ponieważ przeglądarka łączy sąsiednie punkty podczas skalowania. Pobierz PNG, aby zachować pierwotne wymiary w pikselach.

## Jak działa dithering Floyda–Steinberga

Każdy piksel jest nakładany na białe tło i przeliczany na wartość jasności. Zastępuje go najbliższa wartość czerni lub bieli. Przy pełnej sile różnica jest przekazywana czterem sąsiednim pikselom, które nie zostały jeszcze przetworzone. Piksel po prawej otrzymuje 7/16, a trzy piksele poniżej otrzymują kolejno od lewej 3/16, 5/16 i 1/16.

Na przykład obszar o średniej szarości zmienia się w mieszankę czarnych i białych punktów. Z daleka wzór sprawia wrażenie tonu pośredniego, choć wynik zawiera tylko dwa kolory.

## Przygotowanie obrazu do ekranu e-papierowego lub druku termicznego

Najpierw [zmień rozmiar obrazu](/tools/image-resizer/) na rozdzielczość urządzenia. Dla ekranu 800 × 480 przygotuj obraz 800 × 480 przed zastosowaniem ditheringu. Późniejsza zmiana rozmiaru może rozmyć wzór i ponownie wprowadzić szarości.

PNG zawiera nieprzezroczyste czarne i białe piksele. Kodowanie pliku może jednak używać więcej niż jednego bitu na piksel. Jeśli program wymaga 1-bitowego BMP, otwórz pobrany PNG w [konwerterze BMP](/tools/image-to-bmp-converter/) i wybierz opcję 1-bitową.
