## Jak wyodrębnić tabelę z PDF

Otwórz fakturę, wyciąg bankowy lub raport w PDF. Przejdź do strony z tabelą i obrysuj prostokątem jej nagłówki i wiersze. Jeśli na stronie znajduje się tylko tabela, wybierz **Użyj całej strony**.

Sprawdź w sekcji **Podgląd tabeli**, jak dane będą wyglądać w arkuszu kalkulacyjnym. Jeśli dwie kolumny zostały połączone lub wartość trafiła do niewłaściwej kolumny, użyj opcji **Dopasuj granice kolumn** i przesuń granicę w przerwę między kolumnami. Wybierz **Pobierz plik Excel**, aby zapisać edytowalny skoroszyt XLSX, lub **Pobierz CSV**, aby otrzymać plik w kodowaniu UTF-8 do zaimportowania w innej aplikacji.

## Połącz tabelę z wielu stron PDF

Jeśli wyciąg lub raport powtarza ten sam układ tabeli, otwórz pierwszą stronę tabeli. Zaznacz nagłówek i wiersze, pozostawiając numery stron i stopki poza ramką. Sprawdź granice kolumn, wybierz **Połącz strony**, ustaw **Ostatnia strona** i wybierz **Podgląd połączonej tabeli**. Narzędzie stosuje ten sam obszar i granice na każdej kolejnej stronie.

Jeśli na przykład strony od 2 do 5 zaczynają się od `Data`, `Opis` i `Kwota`, wynik zachowa jeden nagłówek i pominie trzy powtórzone wiersze. **Pomiń pasujące pierwsze wiersze** dotyczy tylko pierwszego wiersza każdej kolejnej strony, gdy wszystkie komórki pasują. Wyłącz tę opcję dla tabeli bez nagłówka. Powtórzone transakcje w innych miejscach pozostają w tabeli.

Sprawdź przejścia między stronami w podglądzie. Kopiowanie i pobieranie obejmuje całą połączoną tabelę bez oznaczeń stron. Jeśli kolumny się przesuwają, nagłówek zajmuje kilka wierszy lub rekord jest kontynuowany na następnej stronie, sprawdź te wiersze ręcznie. Różne układy można eksportować osobno. Strona bez tekstu do zaznaczenia w wybranym obszarze zatrzymuje operację i wyświetla numer strony.

## Jakie pliki PDF sprawdzają się najlepiej

Narzędzie odczytuje tekst, który można zaznaczyć w wybranym obszarze, i układa go w wiersze i kolumny. Najlepiej działają tabele z widoczną siatką lub równo ułożonym tekstem. Jeśli pracujesz ze skanem, najpierw rozpoznaj tekst za pomocą narzędzia OCR PDF. Przed użyciem danych w arkuszu sprawdź w podglądzie sumy i identyfikatory.

Jeśli chcesz wyeksportować kolejną tabelę, zaznacz ją w tym samym PDF-ie. PDF i wyodrębnione dane są przetwarzane w Twojej przeglądarce.

W pliku Excel identyfikatory z zerami wiodącymi są zapisywane jako tekst. Podczas eksportu do CSV przed tekstem przypominającym formułę dodawany jest apostrof, dzięki czemu arkusze kalkulacyjne odczytują go jako dane.
