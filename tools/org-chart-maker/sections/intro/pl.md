## Jak utworzyć schemat organizacyjny z danych z Excela lub Arkuszy Google?

Przygotuj trzy kolumny w podanej kolejności — **imię i nazwisko**, **przełożony** i **stanowisko**. Stanowisko możesz pominąć. Skopiuj komórki bez nagłówków kolumn i wklej je w miejsce przykładowych danych. Schemat zaktualizuje się w przeglądarce. Możesz też wpisywać wiersze ręcznie, oddzielając pola przecinkami. Narzędzie przetwarza dane osób lokalnie.

Zacznij na przykład od `Alex,,Dyrektor`. Dzięki pustemu środkowemu polu Alex znajdzie się na szczycie schematu. W następnym wierszu dodaj `Sam,Alex,Lider sprzedaży`, a w kolejnym `Kim,Sam,Opiekun klienta`. Bezpośrednim przełożonym Kim jest Sam, a przełożonym Sama jest Alex. Jeśli pole CSV zawiera przecinek, ujmij je w podwójne cudzysłowy, jak w przykładzie `"Lee, Sam",Alex,Sprzedaż`.

## Jak przypisać każdej osobie przełożonego?

Każdy przełożony musi mieć własny wiersz. Jego dane muszą być zapisane wszędzie tak samo, z uwzględnieniem wielkości liter. Przełożonych możesz wpisać po członkach ich zespołów. Osoby podlegające temu samemu przełożonemu pojawią się w kolejności z listy.

Jeśli dwie osoby mają to samo imię, dodaj nazwisko lub identyfikator pracownika. Używaj tego samego oznaczenia wszędzie tam, gdzie dana osoba występuje jako przełożony. Pozostaw puste tylko jedno pole przełożonego. W schemacie z jedną osobą na szczycie hierarchii zależności służbowe nie mogą tworzyć pętli, a jedna osoba nie może mieć dwóch bezpośrednich przełożonych.

## Który format wybrać, PNG czy SVG?

Do prezentacji lub wiadomości wybierz PNG. Format SVG zachowuje ostrość po powiększeniu i dobrze sprawdza się przy drukowaniu szerokich schematów. Aby odczytać drobne napisy, wybierz **Rozmiar rzeczywisty**. Oba formaty obejmują cały schemat, także gałęzie poza widocznym obszarem podglądu.

Listę osób możesz przygotować w [edytorze CSV](/pl/tools/csv-editor/). Aby narysować schemat, na którym jedna osoba podlega kilku przełożonym, skorzystaj z narzędzia [Podgląd Mermaid](/pl/tools/mermaid-previewer/).
