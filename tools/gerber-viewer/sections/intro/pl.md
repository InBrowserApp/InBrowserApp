## Sprawdź pliki produkcyjne PCB przed zamówieniem

Otwórz archiwum ZIP, które zamierzasz wysłać do producenta PCB, lub wybierz razem poszczególne pliki Gerber i Excellon. Przeglądarka Gerber online nakłada pliki na siebie zgodnie z ich współrzędnymi z eksportu. Zostaw widoczny obrys płytki i przełączaj warstwy miedzi, maski lutowniczej, nadruku i wierceń, aby sprawdzić ich wzajemne położenie. Wybierz **Dopasuj do widoku**, aby zobaczyć cały rysunek. Następnie powiększ widok i przeciągnij rysunek, aby przyjrzeć się polu lutowniczemu lub otworowi montażowemu.

## Odczytuj warstwy razem

- **Obrys płytki** pokazuje zamierzoną linię cięcia wokół PCB. Porównaj szerokość i wysokość z projektem i sprawdź wycięcia wewnątrz obrysu.
- **Miedź i maska lutownicza** pokazują elementy miedziane i otwory w masce. Porównaj te warstwy po tej samej stronie, aby sprawdzić odsłonięte pola lutownicze.
- **Nadruk** zawiera oznaczenia takie jak identyfikatory elementów i symbole polaryzacji. Wyświetl go razem z maską, aby znaleźć oznaczenia nachodzące na odsłonięte pola lutownicze.
- **Pliki wierceń Excellon** pokazują pozycje otworów i szczelin. Sprawdź, czy przelotki pokrywają się ze swoimi polami i czy otwory montażowe są w zamierzonych miejscach. Użyj opcji **Odbij widok**, aby obejrzeć drugą stronę z zachowaniem wzajemnego położenia warstw.

Wypróbuj przykładową płytkę, aby zobaczyć, jak nakładają się oznaczenia wierceń, miedź i obrys, zanim otworzysz własne pliki.

## Eksportuj pliki Gerber i wiercenia ze wspólnym początkiem układu współrzędnych

Używaj rozszerzonego formatu Gerber (RS-274X lub X2) do zapisu warstw oraz formatu Excellon do danych o wierceniach. Przy eksporcie obu zestawów z edytora PCB ustaw ten sam punkt początkowy. Jeśli otwory wydają się przesunięte lub mają niewłaściwą skalę, sprawdź punkt początkowy, jednostki i format współrzędnych. Następnie otwórz zaktualizowane pliki. Współrzędne dziesiętne w pliku Excellon są jednoznaczne także wtedy, gdy nagłówek pliku nie określa formatu o stałej liczbie cyfr.

Użyj tego podglądu do obejrzenia wyeksportowanych warstw. Uruchom kontrolę reguł projektowych w edytorze PCB i skorzystaj z narzędzi producenta, aby sprawdzić zgodność z jego wymogami produkcyjnymi.

[Praca z przeglądarką Gerber w KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Dokumentacja formatu Gerber firmy Ucamco](https://www.ucamco.com/en/gerber)
