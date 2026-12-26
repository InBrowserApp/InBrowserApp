## Jak otworzyć wyciąg CAMT.053 w Excelu?

Wybierz bankowy wyciąg **CAMT.053 XML** lub wypróbuj przykład. Sprawdź konto, daty i kwoty w podglądzie, a następnie pobierz CSV. W Excelu importuj plik jako UTF-8 z przecinkiem jako separatorem. Ustaw kolumny konta i referencji jako **Tekst**, aby zachować początkowe zera. Jeśli arkusz używa przecinka dziesiętnego, przy imporcie kwot wybierz ustawienia regionalne odczytujące kropkę dziesiętną.

## Jakie transakcje pojawią się w CSV?

Każda operacja bankowa (`Ntry`) tworzy jeden wiersz. Uznanie EUR 1250.00 pojawia się jako **1250.00**, a obciążenie EUR 48.75 jako **-48.75**. Waluta ma osobną kolumnę. Przed sumowaniem kwot filtruj według konta, waluty i statusu operacji. Salda początkowe i końcowe są pomijane.

Płatność zbiorcza może zawierać szczegóły kilku transakcji pod jedną operacją. Konwerter zachowuje sumę bankową raz i łączy dostępne nazwy oraz szczegóły płatności w tym samym wierszu. Data księgowania wskazuje, kiedy bank zaksięgował operację. Data waluty służy do obliczania odsetek.

## Jakich plików można użyć?

Użyj nieskompresowanego wyciągu bankowego ISO 20022 w UTF-8 z komunikatem `BkToCstmrStmt`. Raporty CAMT.052, powiadomienia CAMT.054 i zlecenia płatnicze są innymi komunikatami. CSV to podsumowanie. Zachowaj XML do uzgadniania i sprawdzania szczegółów bankowych.

Dla innych eksportów bankowych wypróbuj [OFX do Excela](../ofx-to-excel/) lub [QIF do CSV](../qif-to-csv-converter/).
