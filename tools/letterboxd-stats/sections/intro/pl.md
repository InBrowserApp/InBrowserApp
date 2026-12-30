## Jak sprawdzić statystyki Letterboxd?

Wyeksportuj dane w [ustawieniach danych Letterboxd](https://letterboxd.com/settings/data/). Rozpakuj ZIP i wybierz `diary.csv` z głównego folderu. Plik pozostaje w przeglądarce. Wczytaj przykład, by wypróbować wykresy bez konta.

Wybierz rok, aby zobaczyć wszystkie miesiące, także te bez seansów. Do dziennika możesz skopiować podsumowanie z liczbami i ocenami, bez tytułów i tagów.

## Co liczy się jako seans?

Każdy wpis to jeden seans. Dwa filmy w sobotę i powtórka jednego z nich w niedzielę to trzy seanse w ciągu dwóch dni. Powtórkę oznacza wyłącznie wartość `Yes` w kolumnie `Rewatch`.

Wykresy korzystają z pola `Watched Date` w formacie `YYYY-MM-DD`. Jeśli arkusz zmienił zapis dat na przykład na `03/04/21`, wskaż, czy pierwszy jest miesiąc, czy dzień. Dwucyfrowe lata oznaczają okres 2000–2099. W razie wątpliwości otwórz oryginalny CSV z archiwum ZIP. Film obejrzany 31 grudnia i wpisany 2 stycznia liczy się do grudnia. `Date` to data wpisu, a `Year` to rok premiery. Wpis bez prawidłowej daty seansu zwiększa łączną liczbę seansów, ale nie liczbę dni.

## Jak obliczana jest średnia?

Liczą się oceny od pół gwiazdki do pięciu, co pół gwiazdki. Przy 4 i 3½ gwiazdki oraz jednym seansie bez oceny średnia dwóch ocen to 3,75. Rozkład pokazuje, ile razy wystawiono każdą ocenę.

`watched.csv` i `ratings.csv` nie zawierają tej samej historii co dziennik. Do danych z serwisu Netflix użyj narzędzia [Statystyki oglądania Netflix](../netflix-viewing-stats/).
