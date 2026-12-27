## Otwórz plik BibTeX w Excelu lub Google Sheets

Wyeksportuj bibliotekę z Zotero lub JabRef jako plik `.bib` w kodowaniu UTF-8 albo użyj bibliografii z projektu LaTeX. Upuść plik tutaj, sprawdź podgląd i pobierz CSV. Zaimportuj go, używając przecinka jako separatora. Ustaw kolumny identyfikatorów jako tekst, aby zachować początkowe zera.

Każdy wpis staje się jednym wierszem w pierwotnej kolejności. Powtarzające się klucze cytowań pozostają w osobnych wierszach. Konwerter działa w przeglądarce i przyjmuje pliki do 10 MiB oraz tabele do miliona komórek.

## Co dzieje się z polami BibTeX?

Dla wpisu zaczynającego się od `@article{parks2024,` pierwsze dwie kolumny to `citation_key` z wartością `parks2024` i `entry_type` z wartością `article`. Nazwy pól stają się nagłówkami kolumn zapisanymi małymi literami. Pole takie jak `author = {Lee, Kim and Costa, Ana}` staje się jedną komórką zawierającą **Lee, Kim and Costa, Ana**. Brakujące pola pozostają puste.

Zewnętrzne nawiasy klamrowe lub cudzysłowy są usuwane z prostych wartości. Wewnętrzne nawiasy, polecenia LaTeX, nazwy makr i wyrażenia połączone znakiem `#` pozostają tekstem. Konwerter pomija komentarze, definicje `@string` i bloki `@preamble`. Nie rozwija makr ani nie dziedziczy pól z innych wpisów. Apostrof na początku chroni tekst, który arkusz kalkulacyjny mógłby potraktować jako formułę.

## Przejrzyj źródła do przeglądu literatury

Filtruj według roku lub słów kluczowych, dodaj kolumnę na decyzje dotyczące selekcji i użyj [narzędzia do usuwania duplikatów CSV](../csv-duplicate-remover/), aby sprawdzić powtarzające się identyfikatory DOI. Przed udostępnieniem sprawdź notatki i ścieżki załączników. Zachowaj oryginalną bibliografię do cytowania.

W przypadku eksportów RIS użyj [konwertera RIS na CSV](../ris-to-csv-converter/). Aby utworzyć sformatowaną listę źródeł, użyj [konwertera bibliografii](../bibliography-converter/).
