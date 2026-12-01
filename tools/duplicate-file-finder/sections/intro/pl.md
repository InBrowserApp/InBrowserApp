## Jak znaleźć duplikaty plików w folderze

Wybierz **Wybierz folder**, aby przeskanować folder i jego podfoldery. Wypróbuj folder pobranych plików, wyeksportowane zdjęcia lub starą kopię zapasową. Raport grupuje pliki o identycznej zawartości i pokazuje ścieżkę każdej kopii. Użyj opcji **Kopiuj ścieżki**, aby zapisać listę dla każdej grupy podczas przeglądania plików w menedżerze plików. Skanowanie odbywa się w przeglądarce, a pliki pozostają na urządzeniu.

## Jak wykrywane są duplikaty plików?

Pliki o tym samym rozmiarze są kandydatami. Narzędzie odczytuje każdy z nich fragmentami i porównuje jego sumę SHA-256 z sumami pozostałych kandydatów o tym samym rozmiarze. Na przykład `Downloads/photos/beach.jpg` i `Downloads/backup/beach-copy.jpg` trafią do jednej grupy, jeśli zawierają te same bajty. Zdjęcie o zmienionym rozmiarze, edytowany dokument lub plik o tej samej nazwie mogą mieć inną zawartość.

## Co oznacza rozmiar dodatkowych kopii?

Narzędzie zlicza pliki, które można usunąć, zachowując jedną kopię z każdej grupy. Grupa trzech kopii pliku o rozmiarze 4 MiB ma dwie dodatkowe kopie o łącznym rozmiarze 8 MiB. Najpierw wyświetlane są grupy z największymi dodatkowymi kopiami. Wybierz ścieżkę do zachowania w zależności od miejsca używania pliku. Przenoszenie i usuwanie odbywa się w menedżerze plików.
