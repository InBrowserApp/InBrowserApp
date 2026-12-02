## Jak odczytać dane z faktury OFD

Wybierz lub upuść chińską fakturę VAT w formacie `.ofd`. Przeglądarka odczyta uporządkowane dane wewnątrz pliku i wyświetli szczegóły faktury. Wybierz **Skopiuj dane**, aby wkleić wyświetlone nazwy pól i ich wartości w innej aplikacji. Kliknij **Pobierz JSON**, aby zapisać plik dla skryptu lub innego systemu. Faktura pozostaje na Twoim urządzeniu.

## Które pola faktury są dostępne?

Wynik może zawierać numer faktury, kod faktury, datę wystawienia, nazwy i identyfikatory podatkowe nabywcy i sprzedawcy, kwotę netto, kwotę VAT i kwotę brutto. Zobaczysz tylko pola dostępne w fakturze. Plik JSON zapisuje wartości jako tekst, dzięki czemu zachowuje zera wiodące w numerach faktur i wszystkie miejsca po przecinku w kwotach.

## Jakie faktury OFD można odczytać?

Użyj oryginalnej chińskiej faktury VAT, której plik OFD zawiera osadzone dane faktury w formacie XML lub uporządkowane znaczniki wskazujące tekst faktury. Narzędzie nie odczyta danych z plików złożonych wyłącznie z obrazów ani z dokumentów OFD pozbawionych tych pól. Część w pełni cyfrowych faktur jest dostarczana w osobnym pliku XML. To narzędzie otwiera pliki OFD i odczytuje ogólne pola faktury. Nie sprawdza podpisów elektronicznych ani nie odczytuje poszczególnych pozycji faktury.

Otwórz fakturę w [przeglądarce OFD](../ofd-viewer/), aby zobaczyć jej układ, lub [przekonwertuj OFD na PDF](../ofd-to-pdf-converter/), aby udostępnić kopię o stałym układzie.
