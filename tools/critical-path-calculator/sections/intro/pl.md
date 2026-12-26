## Jak wyznaczyć ścieżkę krytyczną projektu?

Wpisz każde zadanie w osobnym wierszu w kolejności **nazwa zadania, czas trwania, poprzedniki**. Oddziel pola średnikiem lub tabulatorem. Zapis `Realizacja;3;Projekt,Recenzja` oznacza, że zadanie „Realizacja” trwa trzy jednostki czasu i może się zacząć dopiero po zakończeniu zadań „Projekt” i „Recenzja”. Wiersze z arkusza wklej bez nagłówka. Nazwy muszą się dokładnie zgadzać, ale kolejność wierszy jest dowolna.

Używaj jednej jednostki, np. godzin lub dni roboczych. Dla kamienia milowego wpisz 0. Terminy liczymy od początku projektu. Dwudniowe zadanie rozpoczęte w chwili 0 kończy się w chwili 2. Wtedy może ruszyć następne. Obliczenia zakładają dostępność zasobów, brak przerw w kalendarzu i brak dodatkowych opóźnień między zadaniami.

W przykładzie „Planowanie” trwa 2 dni, „Projekt” 4 dni, a „Realizacja” 3 dni. Kamień milowy „Premiera” nie wydłuża tej ścieżki. Łącznie to **9 dni**. Zadania „Pisanie” i „Recenzja” zajmują razem 3 dni i biegną równolegle do zadania „Projekt”. Suma czasów wszystkich zadań zawyżyłaby więc czas trwania projektu.

## Czym różni się całkowity zapas czasu od swobodnego?

Całkowity zapas czasu określa, o ile można opóźnić zadanie bez przesuwania końca projektu. Swobodny zapas czasu określa, o ile można je opóźnić bez zmiany najwcześniejszego startu któregokolwiek bezpośredniego następnika. Dla wszystkich zadań końcowych terminem granicznym jest koniec projektu.

„Pisanie” kończy się w chwili 4 i od razu może ruszyć „Recenzja”. Zadanie „Pisanie” ma **1 dzień całkowitego zapasu czasu**, ale nie ma swobodnego zapasu. Dzień opóźnienia przesuwa start zadania „Recenzja” na chwilę 5, a „Realizacja” nadal może ruszyć w chwili 6. „Pisanie” i „Recenzja” dzielą ten sam dzień zapasu. Dwukrotne wykorzystanie go opóźniłoby premierę.

## Co się dzieje, gdy kilka ścieżek jest równie długich?

W metodzie ścieżki krytycznej (CPM) obliczenia w przód wyznaczają najwcześniejszy start zadania na podstawie najpóźniejszego z zakończeń poprzedników. Dodanie czasu trwania daje najwcześniejszy koniec. W obliczeniach wstecz wybiera się najmniejszy z najpóźniejszych terminów rozpoczęcia następników. To najpóźniejszy koniec zadania. Po odjęciu czasu trwania otrzymujemy najpóźniejszy start. Różnica między najpóźniejszym a najwcześniejszym startem to całkowity zapas czasu.

Zmień czas trwania zadania „Recenzja” z 1 dnia na 2 dni. Obie gałęzie kończą się teraz w chwili 6, a projekt nadal trwa 9 dni. Przejrzyj obie ścieżki za pomocą przycisków nawigacji. Skrócenie tylko jednej gałęzi nie zmieni długości drugiej.
