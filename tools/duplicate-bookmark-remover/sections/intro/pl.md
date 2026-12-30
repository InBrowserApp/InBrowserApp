## Jak usunąć duplikaty zakładek?

Wyeksportuj zakładki do pliku HTML z menedżera zakładek w Chrome, z menu Ulubione w Edge lub z biblioteki w Firefoksie. Zachowaj ten plik jako kopię zapasową. Otwórz go tutaj, aby porównać powtarzające się adresy URL i sprawdzić tytuły oraz foldery przed pobraniem nowego pliku.

Domyślnie w każdym folderze zostaje pierwsza zakładka z danym adresem URL. Jeśli ten sam adres występuje dwa razy w folderze **Do przeczytania** i raz w folderze **Praca**, w każdym z nich zostanie po jednej zakładce. Po porównaniu wszystkich folderów łącznie zostanie tylko jedna. O tym, które wystąpienie jest pierwsze, a które ostatnie, decyduje kolejność w pliku, niezależnie od daty dodania.

## Które adresy URL są uznawane za duplikaty?

Narzędzie dekoduje encje HTML i usuwa białe znaki z początku i końca adresu, a następnie porównuje pełne adresy. Różne tytuły mogą prowadzić do tego samego adresu URL. Linki pozostają osobno, jeśli różnią się wielkością liter, protokołem, ukośnikiem na końcu, parametrami zapytania lub fragmentem adresu. Na przykład `https://example.org/guide#setup` i `https://example.org/guide#faq` to dwa różne adresy.

Obsługiwane są tylko zakładki HTTP i HTTPS bez danych logowania w adresie. Nowy plik zachowuje strukturę folderów, kolejność linków, tytuły i prawidłowe daty dodania zakładek. Pomijane są skryptozakładki, pliki lokalne, ikony, etykiety, opisy i separatory. Przed użyciem pliku sprawdź liczbę pominiętych linków.

## Jak zaimportować oczyszczony plik HTML?

W przeglądarce wybierz opcję importowania zakładek z pliku HTML. Import zwykle dodaje zakładki do już istniejących. Wypróbuj go w osobnym profilu, zanim wprowadzisz zmiany w głównej kolekcji. Narzędzie nie może edytować ani usuwać zakładek w przeglądarce.

Aby wyświetlić zakładki w arkuszu kalkulacyjnym, użyj [konwertera zakładek na CSV](../bookmarks-to-csv-converter/). Z listy adresów internetowych utworzysz plik do importu za pomocą [generatora zakładek HTML](../bookmarks-html-generator/).
