## Jak znaleźć dziennik Letterboxd

Na koncie Letterboxd otwórz Settings, przejdź do Data i wyeksportuj dane. Rozpakuj pobrany plik i wybierz `diary.csv`. Lista obejrzanych filmów i pliki ocen nie zawierają osobnego wpisu dla każdego seansu. Narzędzie odczytuje plik lokalnie bez otwierania profilu i pobierania plakatów.

## Do którego roku należy film?

Wybierz rok lub zobacz wszystkie lata razem. Każdy wpis dziennika to jeden seans. Miesiąc i rok pochodzą z `Watched Date`, a nie z roku premiery czy dnia wpisania. Film obejrzany 31 grudnia i zapisany 2 stycznia należy do grudnia. Użyj oryginalnych dat w formacie `YYYY-MM-DD`.

Dwa filmy jednego dnia to dwa seanse i jeden dzień oglądania. Powtórka liczy się jako ponowny seans tylko wtedy, gdy `Rewatch` ma wartość `Yes`.

W przypadku dat takich jak `03/04/21` wskaż, czy najpierw podano miesiąc, czy dzień. Rok zapisany dwiema cyframi jest odczytywany jako rok z zakresu 2000–2099. W razie wątpliwości otwórz oryginalny plik CSV z archiwum ZIP. Wpisy bez prawidłowej daty wliczają się do łącznej liczby seansów, ale nie zwiększają liczby dni oglądania.

## Jak działa średnia ocena

Oceny wynoszą od połowy do pięciu gwiazdek co pół gwiazdki. Jeśli dwa filmy mają 3 i 4 gwiazdki, a trzeci nie ma oceny, średnia to 3,5 gwiazdki z dwóch ocen. Wszystkie trzy seanse są liczone. Podsumowanie zawiera sumy bez tytułów filmów. Dla innej historii użyj [Netflix viewing stats](../netflix-viewing-stats/).
