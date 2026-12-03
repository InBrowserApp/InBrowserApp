## Jak zapisać faktury XRechnung i ZUGFeRD w jednym pliku CSV

Wybierz lub przeciągnij kilka plików faktur naraz. Każda odczytana faktura zajmuje w podglądzie jeden wiersz. Wybierz **Pobierz CSV**, aby zapisać wszystkie odczytane faktury, nawet jeśli podgląd pokazuje tylko pierwsze wiersze. Otwórz plik CSV w kodowaniu UTF-8 w Excelu, LibreOffice Calc lub Arkuszach Google. Jeśli Excel umieści wszystkie dane w jednej kolumnie, zaimportuj plik jako UTF-8 z przecinkiem jako separatorem. Zaimportuj kolumnę z numerem faktury jako tekst, aby zachować zera wiodące.

## Jakie pliki można otworzyć?

XRechnung korzysta z XML w formacie UBL lub CII. W przypadku ZUGFeRD 2.x lub Factur-X wybierz PDF z osadzonym plikiem XML faktury albo wyodrębniony XML. Jeśli masz zwykły PDF lub skan, poproś nadawcę o fakturę ustrukturyzowaną. Pominięte pliki są wyświetlane wraz z nazwą i przyczyną pominięcia. Nadal możesz pobrać faktury, które udało się odczytać.

## Jak odczytywać kwoty i noty kredytowe w eksporcie

CSV zawiera nazwę pliku źródłowego, numer i datę wystawienia faktury, dostawcę, typ dokumentu, walutę, kwotę netto, VAT, kwotę brutto oraz kwotę do zapłaty. Każda kwota pochodzi z odpowiedniego pola faktury. Brakujące kwoty pozostają puste, a kwota do zapłaty może różnić się od brutto ze względu na przedpłaty lub zaokrąglenia. Eksport zachowuje walutę i znak kwoty wskazany w dokumencie, również w notach kredytowych. Przed zsumowaniem kwot zastosuj filtr waluty. Przy uzgadnianiu not kredytowych sprawdź typ dokumentu.

Pliki są przetwarzane w przeglądarce. Zachowaj oryginalne faktury w dokumentacji. Aby sprawdzić pozycje i dane płatności pojedynczej faktury, otwórz [przeglądarkę e-faktur](/pl/tools/e-invoice-viewer/).
