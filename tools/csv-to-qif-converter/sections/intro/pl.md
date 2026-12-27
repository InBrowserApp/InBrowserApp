## Konwertowanie wyciągu bankowego na QIF

Otwórz eksport CSV lub TSV dla jednego rachunku i jednej waluty. Jeśli bank umieszcza tytuł nad tabelą, wybierz wiersz z nazwami kolumn. Dopasuj datę, odbiorcę i kwotę. Przy osobnych kolumnach obciążeń i uznań przypisz wypłaty do wydatków, a wpłaty do wpływów.

Porównaj sumy z wyciągiem. Zakup powinien mieć wartość ujemną, a wpłata dodatnią. Jeśli bank zapisuje zakupy kartą jako kwoty dodatnie, odwróć znaki w pojedynczej kolumnie kwot. Dla wartości `1,234` jawnie wybierz separator dziesiętny i sprawdź, czy podgląd pokazuje 1234 (liczbę całkowitą) czy 1.234 (liczbę dziesiętną).

## Osobny wybór dat wejściowych i wyjściowych

W CSV z dniem na początku `03/04/2026` oznacza 3 kwietnia. Wybierz format QIF z miesiącem na początku, a data zmieni się na `D04/03/2026`. W aplikacji docelowej wybierz tę samą kolejność dat. Przed importem całego pliku sprawdź pierwszy rekord.

Dla płatności 48.25 zapis `T-48.25` podaje kwotę ze znakiem. Wiersze `P`, `M` i `L` zawierają odbiorcę, notatkę i kategorię. Każdą transakcję kończy `^`. Podziały wierszy w polach są zamieniane na spacje. Dwukropek oddziela kategorię od podkategorii, jak w `Food:Groceries`.

## Co można zaimportować?

Pobierany plik Quicken Interchange Format jest kodowany w UTF-8 i przeznaczony dla rachunku bankowego, karty kredytowej lub gotówki. W programie wybierz odpowiedni rachunek i walutę. Obsługa zależy od aplikacji i wersji. Przed ponownym importem tych samych dat sprawdź duplikaty.

Plik może zawierać do 50 000 wierszy danych i zajmować do 8 MiB. Każdy wiersz oznacza jedną transakcję. Transakcje inwestycyjne, przelewy między rachunkami i podzielone kategorie nie są obsługiwane. Wiersze poprawisz w [edytorze CSV](/pl/tools/csv-editor/). Jeśli aplikacja wymaga danych rachunku i kodu waluty, wypróbuj [CSV na OFX](/pl/tools/csv-to-ofx-converter/). Istniejący QIF sprawdzisz przez [QIF na CSV](/pl/tools/qif-to-csv-converter/).
