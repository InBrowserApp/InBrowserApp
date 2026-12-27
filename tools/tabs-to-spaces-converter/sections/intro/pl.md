## Jak zamienić tabulatory na spacje?

Wklej kod i ustaw szerokość tabulacji tak jak w edytorze. Opcja **Tylko wcięcia** zmienia spacje i tabulatory przed pierwszym innym znakiem wiersza. Zachowuje tabulatory wewnątrz komentarzy, tekstu i pól danych. Wyłącz ją, aby zamienić też tabulatory między kolumnami raportu tekstowego.

Przy stałej szerokości znaków teksty mogą wyglądać identycznie. Sprawdź licznik pod wynikiem. Skopiuj tekst lub pobierz plik UTF-8. Przeglądarka ujednolica końce wierszy do LF.

## Dlaczego tabulator może dać mniej niż cztery spacje?

Przy szerokości 4 pozycje tabulacji wypadają w kolumnach 4, 8, 12 itd., licząc od zera. Tabulator przesuwa do kolejnej pozycji. `→` oznacza jeden tabulator, a `·` jedną spację.

- `→item` zmienia się w `····item`.
- `··→item` również daje `····item`, bo dwie kolumny są już zajęte.
- Po wyłączeniu ograniczenia do wcięć `name→42` zmienia się w `name····42`. Tabulator przesuwa z kolumny 4 do 8.

## Zamiana spacji z powrotem na tabulatory

Wybierz **Spacje na tabulatory**, aby skrócić ciągi zwykłych spacji. Przy szerokości 4 sześć początkowych spacji daje tabulator i dwie spacje. Pojedyncze spacje między słowami zostają. Ponowne rozwinięcie przywraca pozycje kolumn, choć układ znaków może się zmienić.

Każdy punkt kodowy Unicode zajmuje jedną kolumnę. Terminal może inaczej wyświetlać szerokie znaki, emoji i znaki łączące. Dane są traktowane jak zwykły tekst. Przed zapisem sprawdź literały tekstowe, pliki TSV i polecenia w Makefile, gdzie tabulatory mogą mieć znaczenie.

[Znajdź niewidoczne znaki](../unicode-invisible-character-checker/) lub [usuń nadmiarowe spacje](../remove-extra-spaces/) w tekście.
