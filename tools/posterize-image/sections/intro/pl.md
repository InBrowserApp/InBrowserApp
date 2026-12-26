## Jak wykonać posteryzację zdjęcia?

Wybierz obraz PNG, JPEG lub WebP albo wypróbuj przykład. Jeśli tworzysz plakat lub wzór do malowania, zacznij od **4 poziomów na kanał**. Wybierz 2, aby podkreślić kształty, lub 8, aby zachować szczegóły twarzy. Przed pobraniem porównaj efekt z oryginałem w rzeczywistym rozmiarze.

## Ile kolorów będzie miał obraz?

Wartości czerwieni, zieleni i błękitu są zaokrąglane osobno do najbliższego poziomu. Przy 4 poziomach każdy kanał przyjmuje wartość 0, 85, 170 lub 255. Przykład dla piksela RGB: `(60, 150, 220)` → `(85, 170, 255)`. W przypadku nieprzezroczystych pikseli 4 poziomy na kanał dają **do 64 kolorów RGB**, a 2 poziomy do 8 kolorów.

Aby uzyskać czarne i białe punkty, użyj [ditheringu](../image-dithering/). Aby utworzyć edytowalne ścieżki, skorzystaj z [wektoryzacji obrazu](../image-vectorizer/).

Plik PNG zachowuje wymiary w pikselach i przezroczystość oryginału. W przypadku półprzezroczystych pikseli zaokrąglenia w przeglądarce mogą nieznacznie zmienić wartości RGB. Wartość kanału alfa pozostaje taka sama.
