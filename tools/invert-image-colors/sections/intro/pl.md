## Jak odwrócić kolory obrazu

Wybierz nieruchomy PNG, JPEG lub WebP, upuść go tutaj albo wklej obraz ze schowka. Porównaj oryginał z negatywem i pobierz odwrócony PNG w oryginalnych wymiarach pikselowych. Przetwarzanie odbywa się w przeglądarce.

Możesz rozjaśnić ciemny zrzut ekranu do wydruku, odwrócić czarno-białą grafikę liniową lub obejrzeć zeskanowany czarno-biały negatyw. Każdy kolor się zmienia. Aby zmienić tylko jeden kolor, użyj [zamiany koloru obrazu](/pl/tools/image-color-replacer/).

## Co dzieje się z każdym pikselem?

Dla każdego kanału czerwonego, zielonego i niebieskiego odejmij jego 8-bitową wartość od 255. Czarny staje się biały, czerwony cyjanem, a `RGB(32, 100, 220)` zmienia się w `RGB(223, 155, 35)`. Orientacja obrazu się nie zmienia.

Krycie pozostaje takie samo. Całkowicie przezroczyste obszary pozostają niewidoczne. Konwersja kolorów i zaokrąglanie przez przeglądarkę przy półprzezroczystych krawędziach mogą nieco zmienić wartości RGB. PNG zawiera wyrenderowane piksele. Oryginalne metadane aparatu nie są kopiowane.

## Czy można zmienić negatyw filmowy w pozytyw?

Odwrócenie monochromatycznego skanu daje pozytyw. Film kolorowy często ma pomarańczową maskę, której proste odwrócenie nie skoryguje. W monochromatycznym skanie z wyblakłą czernią dostosuj [jasność i kontrast](/pl/tools/image-brightness-contrast/) po odwróceniu.

Używaj plików do 64 MiB i 16 megapikseli, o bokach nie dłuższych niż 8192 piksele. Większe pliki najpierw [zmniejsz](/pl/tools/image-resizer/).
