## Sprawdzanie dokumentu XML według schematu XSD

Wklej dokument XML i główny schemat XSD (XML Schema Definition) albo otwórz pliki UTF-8 ze swojego urządzenia. Kliknij **Sprawdź XML**, aby zweryfikować, czy elementy, atrybuty, typy danych i przestrzenie nazw są zgodne ze schematem. Walidacja odbywa się w przeglądarce.

## Jak odczytać błędy walidacji

W wynikach zobaczysz, czy dokument XML zawiera błąd składni, czy nie można wczytać schematu albo czy dokument narusza regułę schematu. Jeśli numer wiersza i ścieżka XML są dostępne, pomogą znaleźć element, którego dotyczy błąd. Wczytaj przykład i zmień `49.50` na `unknown`, aby sprawdzić, co się stanie, gdy schemat oczekuje liczby dziesiętnej.

## Dołączanie i importowanie schematów

Walidator obsługuje XSD 1.0. Jeśli główny schemat odwołuje się do innego pliku za pomocą `xs:include` lub `xs:import`, rozwiń sekcję **Dołączane lub importowane schematy** i dodaj wskazane pliki. Dla plików w tym samym folderze używaj nazw względnych, takich jak `types.xsd`. Walidator rozwiązuje odwołania na podstawie dodanych plików.
