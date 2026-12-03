## Sprawdź spady i format netto PDF przed drukiem

Otwórz plik PDF do druku i ustaw minimalny spad zgodnie z wymaganiami drukarni. Narzędzie sprawdza spad przy każdej z czterech krawędzi strony i porównuje jej szerokość i wysokość po przycięciu z wymiarami pierwszej strony, której pola można zmierzyć. Włącz **Pokaż strony do sprawdzenia**, aby znaleźć strony o innym formacie, brakujące pola druku i krawędzie ze zbyt małym spadem. Wybierz stronę, aby zobaczyć jej wymiary i schemat pól. PDF pozostaje w przeglądarce.

## Co oznaczają pola stron PDF?

**TrimBox** określa linię cięcia i wyznacza format netto. **BleedBox** wyznacza zewnętrzną granicę spadu. **MediaBox** obejmuje całą stronę PDF, wraz z ewentualnymi znacznikami cięcia i miejscem poza spadem. **CropBox** określa obszar zwykle widoczny w przeglądarce plików PDF. Jeśli brakuje pola TrimBox lub BleedBox, PDF przyjmuje granice pola CropBox. Jeśli brakuje także pola CropBox, używa pola MediaBox. Narzędzie oznacza te wartości domyślne, aby można było odróżnić pola zapisane w pliku wprost.

## Jak odczytać spad przy każdej krawędzi?

Pole TrimBox w formacie A4 o wymiarach 210 × 297 mm, umieszczone pośrodku pola BleedBox o wymiarach 216 × 303 mm, daje spad 3 mm z każdej strony. Przesunięcie jednego z pól zmienia spad przy poszczególnych krawędziach, nawet gdy wymiary pól pozostają bez zmian. Porównaj wyniki dla każdej krawędzi z wymaganiami drukarni. Schemat pokazuje granice pól. Otwórz sam PDF i sprawdź, czy tła i obrazy sięgają w obszar spadu wszędzie tam, gdzie nadruk ma dochodzić do krawędzi po przycięciu.

Jeśli strona wymaga poprawek, zmień format dokumentu lub ustawienia spadu w pliku źródłowym, ponownie wyeksportuj PDF z polami druku i sprawdź nowy plik.

[Narzędzia Adobe Acrobat do przygotowania do druku](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
