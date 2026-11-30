## Jak przekonwertować STEP lub STP na GLB

Kliknij **Otwórz plik** lub upuść model `.step` albo `.stp` w obszarze konwertera. Konwersja odbywa się w przeglądarce, a plik pozostaje na urządzeniu. Wyeksportuj zespół jako jeden plik STEP zawierający wszystkie części. Kliknij **Wypróbuj przykład**, aby przekonwertować model wspornika montażowego. Następnie kliknij **Pobierz GLB** i otwórz wynik w [przeglądarce plików GLB i glTF](../gltf-viewer/).

## Sprawdzanie skali i orientacji

GLB zapisuje scenę 3D w jednym binarnym pliku glTF, który można otwierać w przeglądarkach internetowych i innych aplikacjach. Jednostką w GLB jest metr. Krawędź o długości 60 mm w modelu STEP ma więc w GLB 0,06 m. Konwerter odwzorowuje oś Z modelu STEP jako oś Y, skierowaną w glTF do góry. Części zachowują położenie względem siebie.

## Co zostaje przeniesione do pliku GLB?

Konwerter dzieli obsługiwane powierzchnie CAD na trójkąty, zapisuje poszczególne części jako osobne siatki i przenosi obsługiwane kolory brył i ścian. Zakrzywione powierzchnie są odwzorowane w przybliżeniu za pomocą siatki. Zachowaj plik STEP, aby móc edytować lub mierzyć oryginalne powierzchnie CAD.

Aby sprawdzić model CAD przed konwersją, otwórz go w [przeglądarce plików STEP](../step-viewer/). Jeśli program do druku 3D obsługuje pliki STL, użyj [konwertera STEP na STL](../step-to-stl-converter/).
