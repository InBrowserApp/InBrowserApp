## Jak zamienić mapę wysokości na mapę normalnych?

Wybierz statyczny obraz PNG, JPEG lub WebP albo wczytaj przykład z wypukłymi płytkami. Najlepiej sprawdza się mapa wysokości w skali szarości z jasnymi wzniesieniami. Jeśli rowek po wyrenderowaniu wygląda jak wypukłość, odwróć wysokość. Dostosuj siłę efektu i sprawdź wynik w rzeczywistym rozmiarze przed pobraniem PNG.

Mapa normalnych zmienia oświetlenie powierzchni bez dodawania geometrii. Spoiny między cegłami mogą wyglądać na zagłębione, choć obrys ściany pozostaje taki sam. Na kolorowym zdjęciu wysokość wynika z jasności. Farba, cienie i odbicia mogą tworzyć niepożądane nierówności.

## OpenGL czy DirectX?

Wybierz **OpenGL (+Y)**, jeśli dodatni kierunek kanału zielonego wskazuje w górę, jak w silniku Godot. Dla przeciwnego kierunku wybierz **DirectX (−Y)**. Jeśli oświetlenie wygląda na odwrócone w pionie, zmień format lub odwróć kanał zielony podczas importu. Te operacje wzajemnie się znoszą. Zaimportuj PNG jako mapę normalnych lub dane typu Non-Color, aby silnik odczytał kanały jako kierunki.

## Kolory i krawędzie

Filtr Sobela mierzy nachylenie w obszarze 3 × 3 piksele. Siła efektu skaluje nachylenia przed normalizacją wektora. Czerwień, zieleń i błękit kodują składowe X, Y i Z w przestrzeni stycznej. Płaskie obszary są niebieskofioletowe i mają wartości RGB `128, 128, 255`. Przeglądarka odczytuje 8 bitów na kanał i nakłada obraz na czarne tło. Wynik to nieprzezroczysty PNG o wymiarach oryginału.

Jeśli tekstura już powtarza się bez widocznych łączeń, połącz krawędzie, aby pobierać próbki z przeciwnej strony. W przeciwnym razie filtr powtarza najbliższy piksel brzegowy. Możesz wcześniej dostosować [jasność i kontrast](../image-brightness-contrast/) lub sprawdzić tekstury GPU w [przeglądarce DDS i KTX2](../dds-ktx2-viewer/).
