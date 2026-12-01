## Konwersja GLB na osobne pliki glTF

Otwórz binarny model glTF 2.0 z rozszerzeniem `.glb` lub wypróbuj przykład z teksturą. Wybierz **Pobierz ZIP z glTF**, aby zapisać tekstowy plik `.gltf`, jego bufor `.bin` (jeśli występuje) i wyodrębnione obrazy tekstur. Rozpakuj archiwum przed otwarciem glTF w edytorze lub przeglądarce modeli. Zachowaj pliki i folder tekstur razem, aby model mógł odnaleźć zasoby.

Wariant glTF z osobnymi plikami ułatwia przeglądanie zapisu sceny w JSON, podmianę tekstur, edycję zasobów i zarządzanie ich wersjami. Konwersja zachowuje oryginalną scenę, materiały, animacje i odwołania do rozszerzeń. Geometria binarna i skompresowane dane siatki pozostają w oryginalnym formacie. Wszystko odbywa się w przeglądarce.

## Wyodrębnianie pojedynczych obrazów tekstur

Sekcja **Wyodrębnione tekstury** zawiera listę obrazów zapisanych wewnątrz GLB. Użyj opcji **Pobierz** obok obrazu, aby zapisać go osobno. Narzędzie zachowuje oryginalne dane i kodowanie obrazów, w tym typowe pliki PNG i JPEG oraz formaty obsługiwane przez rozszerzenia, takie jak WebP i KTX2. Obraz KTX2 można pobrać do zgodnego edytora nawet wtedy, gdy przeglądarka nie wyświetla miniatury.

Tekstury wskazane jako odwołania do plików zewnętrznych są wymienione osobno. Zachowaj te pliki w oryginalnych lokalizacjach względem wyeksportowanego glTF. Model może też zawierać jednolite kolory materiałów bez żadnych obrazów.

## Otwieranie wyeksportowanego glTF z plikami towarzyszącymi

Otwórz `.gltf`, plik `.bin` i tekstury razem w [przeglądarce plików GLB i glTF](../gltf-viewer/) lub wskaż rozpakowany folder, jeśli tekstury znajdują się w podfolderach. Z pliku GLB z osadzoną geometrią i jedną teksturą PNG powstaje na przykład dokument glTF, binarny bufor geometrii i jeden plik tekstury. Użyj [konwertera glTF na GLB](../gltf-to-glb-converter/), aby ponownie spakować osobne pliki do jednego GLB. [Format plików glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
