## Jak uprościć plik GeoJSON

Otwórz plik GeoJSON z długością i szerokością geograficzną w układzie WGS 84. Określ procent wierzchołków do zachowania i zastosuj uproszczenie. Przełączaj na mapie między geometrią oryginalną i uproszczoną, porównaj liczbę wierzchołków i rozmiar plików, a następnie pobierz wynikowy GeoJSON. Uproszczenie linii i granic poligonów ułatwia wczytanie pliku na mapie internetowej.

## Co oznacza podany procent?

Procent dotyczy wierzchołków, które można usunąć. Przy wartości 35% narzędzie zachowa około 35% tych wierzchołków. Końce linii i węzły, które muszą pozostać, mogą zwiększyć odsetek zachowanych wierzchołków w całym zbiorze. Pokrywające się wspólne granice są upraszczane razem. Narzędzie stara się zachować każdy obiekt poligonowy, ale małe otwory i części obiektów wieloczęściowych mogą stracić szczegóły.

## Co zachowuje uproszczony GeoJSON?

Narzędzie zachowuje identyfikatory i właściwości obiektów oraz współrzędne punktów. Uproszczone linie i poligony zawierają długość i szerokość geograficzną. Użyj pliku źródłowego, jeśli potrzebujesz danych wysokościowych dla tych geometrii. Przed wyborem niskiego procentu porównaj wynik w skali, w której zamierzasz go wyświetlić. Plik źródłowy, podgląd mapy oraz przetwarzanie pozostają w przeglądarce.
