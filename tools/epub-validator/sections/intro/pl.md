## Sprawdź plik EPUB przed udostępnieniem lub publikacją

Wybierz lub upuść plik `.epub`, aby sprawdzić jego strukturę i zawartość w przeglądarce. Walidator obsługuje EPUB 2 i EPUB 3. Sprawdza kontener ZIP, metadane pakietu, kolejność czytania, nawigację oraz odwołania do zasobów takich jak ilustracje. Możesz sprawdzić nieopublikowaną książkę bez przesyłania pliku na serwer.

## Jak czytać raport walidacji

Zacznij od błędów krytycznych i pozostałych błędów, a następnie przejrzyj ostrzeżenia. Każdy komunikat ma kod i opis. Jeśli można ustalić jego lokalizację, zobaczysz też nazwę pliku oraz numer wiersza i kolumny. Szczegóły komunikatów są po angielsku. Jeśli raport wskazuje na odwołanie do ilustracji w pliku `chapter.xhtml`, możesz od razu znaleźć odpowiedni rozdział i sprawdzić ścieżkę do obrazu.

Pobierz pełny raport JSON, aby przekazać go redaktorowi lub zachować wyniki kontroli. Po wprowadzeniu poprawek w edytorze e-booków użyj opcji **Sprawdź inny plik EPUB**, aby zweryfikować nową wersję.

## Przygotuj plik EPUB do dystrybucji

Raport bez błędów i ostrzeżeń to dobry wynik wstępnej kontroli. Narzędzie korzysta z EPUBCheck-TS, implementacji działającej w przeglądarce. Do formalnej weryfikacji zgodności ze specyfikacją użyj [oficjalnego narzędzia W3C EPUBCheck](https://www.w3.org/publishing/epubcheck/) i sprawdź wymagania dystrybutora. Walidacja dotyczy formatu EPUB. Otwórz książkę w narzędziu [Czytnik EPUB](/{guide.stem}/tools/epub-reader/), aby ocenić układ i kolejność czytania. Dostępność sprawdź osobno.
