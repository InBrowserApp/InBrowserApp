## Ile pieniędzy wydaję na zakupy w sklepie Amazon?

Historia zamówień towarów ze sklepu Amazon pozwala sprawdzić wartość zamówień w poszczególnych latach przed odliczeniem zwrotów. Wybierz rok, aby porównać miesiące, w których złożono zamówienia. Przełączaj waluty, aby zobaczyć wyniki dla każdej z osobna. Podsumowanie pokazuje liczbę odrębnych zamówień i wartość największego zamówienia w danym okresie. Możesz je skopiować bez numerów zamówień, nazw produktów i adresów.

W ustawieniach prywatności konta Amazon poproś o kopię swoich danych i uwzględnij historię zamówień. Gdy archiwum będzie gotowe, rozpakuj je i wybierz `Retail.OrderHistory.1.csv` lub `Order History.csv`. Otwieraj po jednym pliku z zamówieniami towarów. Przeglądarka odczytuje plik lokalnie bez pytania o hasło do konta Amazon.

## Dlaczego liczba zamówień może się różnić od liczby wierszy?

Jedno zamówienie może obejmować kilka produktów. Dwa wiersze z tym samym `Order ID` i kwotami 12.50 oraz 7.50 USD liczą się jako jedno zamówienie na 20.00 USD. Po dodaniu zamówienia na 5.00 USD otrzymasz łącznie **25.00 USD za dwa zamówienia**. Największe zamówienie ma wartość 20.00 USD.

Narzędzie dodaje kwotę z kolumny `Total Owed` lub `Total Amount` raz na wiersz, bez mnożenia przez `Quantity`. Powtórzone wiersze również zwiększają sumę, dlatego użyj oryginalnego pliku bez nakładających się kopii danych. Liczy się dzień kalendarzowy z pola `Order Date` bez przeliczania stref czasowych.

## Które wiersze są uwzględniane?

Użyj pliku UTF-8 z przecinkami jako separatorami i angielskimi nagłówkami. Każdy wiersz powinien zawierać numer zamówienia, datę rozpoczynającą się od `YYYY-MM-DD`, trzyliterowy kod waluty w polu `Currency` oraz kwotę większą lub równą zeru. Kwoty zapisuj z kropką dziesiętną, maksymalnie czterema cyframi po kropce i bez separatorów tysięcy. Liczba pominiętych wierszy dotyczy całego pliku.

Narzędzie pomija wiersze z wartością `Canceled` lub `Cancelled` w kolumnie `Order Status` lub `Shipment Status`. Uwzględnia inne statusy, w tym zamówienia otwarte, jeśli pozostałe dane są poprawne. Jeśli brakuje kolumn statusu lub ich zawartość przetłumaczono, anulowane zamówienia mogą pozostać w zestawieniu. Narzędzie nie porównuje danych z osobnymi zwrotami płatności, plikami zakupów cyfrowych ani transakcjami bankowymi. Wynik może się różnić od kwoty faktycznie pobranej z karty po uwzględnieniu zwrotów.

Sprawdź poszczególne wiersze w [edytorze CSV](../csv-editor/) lub pogrupuj dane według innych kolumn za pomocą [generatora tabel przestawnych](../pivot-table-generator/).
