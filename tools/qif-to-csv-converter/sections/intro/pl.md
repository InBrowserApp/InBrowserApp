## Jak otworzyć plik QIF w Excelu

Wybierz plik Quicken Interchange Format lub wypróbuj przykład. Sprawdź daty, odbiorców i kwoty, a następnie pobierz CSV. Konwersja odbywa się w przeglądarce bez logowania do banku.

W Excelu wybierz **Dane → Z tekstu/CSV**. Ustaw UTF-8 i przecinek jako separator. Jeśli kolejność dat jest niejasna, importuj je jako tekst: `03/04/2025` może oznaczać 4 marca albo 3 kwietnia. Dla kwot użyj separatorów dziesiętnych i tysięcy z konta źródłowego. Bezpośrednie otwarcie CSV może zmienić wartości w arkuszu.

## Co dzieje się z podzielonymi transakcjami?

Rekord QIF kończy się znakiem `^`. Wiersz D zawiera datę, P odbiorcę, a T łączną kwotę. Zakup za **−45.00**, podzielony na artykuły spożywcze za −30.00 i domowe za −15.00, zajmie w CSV jeden wiersz z kwotą −45.00. Komórka szczegółów zachowuje razem wiersze kategorii, notatki i kwoty. Suma kolumny kwot uwzględnia zakup tylko raz.

## Obsługiwane konta i limity

Użyj eksportu konta bankowego, gotówkowego, karty kredytowej, aktywów lub zobowiązań. Konwerter odczytuje dostępne nazwy kont i pomija listy, np. kategorii. Inwestycje wyeksportuj osobno. To tabela transakcji, a nie kopia wszystkich ustawień Quicken; zachowaj oryginał.

Plik może mieć do 50 000 transakcji i 8 MiB. Obsługiwany jest UTF-8 z BOM lub bez oraz UTF-16 z BOM. Jeśli dekodowanie UTF-8 się nie powiedzie, sprawdź podgląd Windows-1252. Tekst przypominający formułę arkusza może otrzymać początkowy apostrof. Inne formaty wyciągów obsługuje [konwerter OFX lub QFX do Excela](../ofx-to-excel/). Aby zmienić kolumny przed importem, użyj [edytora CSV](../csv-editor/).
