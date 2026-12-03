## Otwórz teksturę DDS lub KTX2

Wybierz **Otwórz teksturę** albo przeciągnij plik `.dds` lub `.ktx2` do przeglądarki tekstur. Pasek narzędzi pokazuje oryginalne wymiary w pikselach i kodowanie tekstury. Wybierz **Wypróbuj przykład**, aby zobaczyć teksturę z obszarami przezroczystymi i półprzezroczystymi. Plik jest przetwarzany lokalnie w przeglądarce.

## Sprawdź kolor i przezroczystość

Tryb **Kolor** pokazuje obraz bazowy z przezroczystymi obszarami na tle szachownicy. Ułatwia to wykrycie tła lub nieoczekiwanych krawędzi w spricie gry albo zasobie 3D. Wybierz **Alfa**, aby osobno zobaczyć wartości krycia. Czarny oznacza piksele całkowicie przezroczyste, biały — całkowicie kryjące, a szary — częściowo kryjące. Tekstura bez przezroczystości jest w tym widoku biała.

## Jakie formaty DDS i KTX2 można wyświetlić?

Przeglądarka obsługuje standardowe tekstury 2D DDS zakodowane jako DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) lub nieskompresowane BGRA8. Dla KTX2 obsługuje Basis Universal ETC1S, Basis Universal UASTC i RGBA8. DDS (DirectDraw Surface) jest często używany w grach. KTX2 (Khronos Texture 2) służy do przechowywania zasobów graficznych, w tym tekstur rozpowszechnianych wraz z modelami glTF.

Podgląd pokazuje poziom obrazu w pełnej rozdzielczości. Mapy sześcienne, tablice tekstur, tekstury wolumetryczne oraz inne kodowania, takie jak BC7 DDS i HDR KTX2, nie są obsługiwane. Podgląd wymaga WebGL 2. Skompresowane tekstury DDS wymagają ponadto obsługi kompresji tekstur S3TC przez przeglądarkę.
