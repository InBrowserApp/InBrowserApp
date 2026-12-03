## Podziel plik CSV według liczby wierszy

Użyj tego narzędzia, gdy program do importowania danych przyjmuje tylko określoną liczbę wierszy w pliku. Wybierz lub upuść plik CSV, podaj limit w polu **Wiersze danych na plik**, a następnie wybierz **Podziel CSV**. Pobierz i rozpakuj archiwum ZIP przed zaimportowaniem ponumerowanych plików CSV po kolei.

## Przykład z 2 500 wierszami danych

Ustaw limit na 1 000, aby podzielić `orders.csv` na `orders-part-1.csv`, `orders-part-2.csv` i `orders-part-3.csv`. Części zawierają kolejno 1 000, 1 000 i 500 wierszy danych. Każda z nich ma też oryginalny nagłówek, więc można ją zaimportować osobno. Jeśli program do importowania danych wlicza nagłówek do limitu, przed podzieleniem pliku odejmij od tego limitu jeden wiersz.

## Nagłówki, komórki wielowierszowe i formaty plików

Pierwszy rekord jest traktowany jako nagłówek. Puste linie i znaki końca linii w polach ujętych w cudzysłowy są odczytywane zgodnie z regułami formatu CSV. Wielowierszowy adres dostawy lub notatka w komórce ujętej w cudzysłowy pozostają w tym samym wierszu danych. Wartości takie jak `00123` zachowują oryginalną postać tekstową, nawet jeśli arkusz kalkulacyjny wyświetli je później jako liczby.

Narzędzie zachowuje separator i kodowanie plików UTF-8 oraz plików UTF-16 ze znacznikiem kolejności bajtów (BOM). Pliki CSV i ZIP są przetwarzane w przeglądarce. Użyj narzędzia [Edytor CSV](../csv-editor/), aby sprawdzić nazwy kolumn lub przejrzeć plik przed podziałem. Do łączenia tabel przez dopasowanie wartości w wybranej kolumnie służy [Łączenie plików CSV według kolumny](../join-csv-files/).
