## Sprawdź, co zmieniło się w mapie witryny

Porównaj mapy witryny XML sprzed przebudowy serwisu, migracji CMS lub zmiany generatora map z nową wersją. Znajdź nowe adresy URL, wykryj strony, które zniknęły z mapy, i sprawdź, które adresy występują w którymś pliku więcej niż raz. Przeglądarka porównuje wklejony XML lub otwarte pliki.

## Porównaj starszą i nowszą wersję

Wklej pierwotny XML lub wybierz **Otwórz plik XML** w polu **Przed**. Dodaj nowszą wersję w polu **Po**, a następnie wybierz **Porównaj mapy**. Wybierz **Wczytaj przykład**, aby zobaczyć mapę, do której dodano kategorię, z której usunięto starą stronę i w której jeden adres URL występuje dwa razy.

W przypadku dużych serwisów możesz porównać dwa indeksy map witryny i sprawdzić, jak zmieniły się adresy map w indeksie. Jeśli chcesz sprawdzić konkretne strony, otwórz odpowiadającą im mapę z każdej wersji i porównaj te dwa pliki.

## Jak odczytać różnice w adresach URL

Grupy **Dodane** i **Usunięte** zawierają adresy URL występujące tylko w jednej wersji. W grupie **W obu** znajdziesz adresy z obu wersji. Grupa **Duplikaty** podaje liczbę wystąpień w każdym pliku, więc ten sam adres może pojawić się również w innej grupie. Filtruj po fragmencie adresu i wybierz **Kopiuj adresy URL**, aby przenieść wyniki do listy kontrolnej migracji lub arkusza kalkulacyjnego.

Narzędzie porównuje pełną zawartość elementów `<loc>` po usunięciu białych znaków z początku i końca. Zmiana hosta, ciągu zapytania lub końcowego ukośnika oznacza inny adres URL. Zmiany w `lastmod` lub innych polach nie wpływają na grupy adresów URL. Jeśli w nowej mapie brakuje adresu, upewnij się, czy to zamierzone, i osobno sprawdź działanie strony pod tym adresem.
