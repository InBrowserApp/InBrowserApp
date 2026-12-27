## Jak utworzyć wykres skrzypcowy z arkusza?

Umieść każdą grupę w osobnej kolumnie. Możesz na przykład porównać czasy dostaw na trzech trasach, wszystkie w minutach. Obserwacje w tym samym wierszu nie muszą tworzyć par. Przy krótszych próbach zostaw puste komórki i zachowaj separatory. Puste pola są pomijane, a zero liczy się jako obserwacja.

Wklej kolumny i zaznacz opcję nazw grup, jeśli pierwszy wiersz zawiera nagłówki. Stosuj separator dziesiętny właściwy dla języka strony. Jeśli pola w CSV są rozdzielone przecinkami, wybierz opcję „Przecinek”. Gdy liczby zawierają przecinek dziesiętny, rozdziel kolumny tabulatorami lub średnikami.

## Jak odczytać kształt wykresu?

Po obu stronach osi grupy widać lustrzane odbicia wygładzonej krzywej gęstości. Szersze fragmenty wskazują na większe skupienie wartości w danej okolicy. Skala pionowa jest wspólna dla wszystkich grup. Szerokość każdej krzywej jest skalowana osobno do tego samego maksimum, więc liczebności prób porównuj na podstawie liczb pod grupami.

Biała kropka oznacza medianę, a ciemny pasek sięga od pierwszego do trzeciego kwartyla. Kwartyle wyznaczane są przez interpolację liniową między uporządkowanymi obserwacjami, tak jak w [generatorze wykresów pudełkowych](../box-plot-maker/). Dla liczb 1, 2, 3 i 4 mediana wynosi 2,5, a kwartyle pierwszy i trzeci odpowiednio 1,75 i 3,25.

## Jak dobrać stopień wygładzania?

W estymacji gęstości każdej obserwacji odpowiada jądro Gaussa. Domyślnie szerokość pasma dla każdej grupy wyznacza reguła Scotta. Odchylenie standardowe z próby dzieli się przez pierwiastek piątego stopnia z liczebności tej próby. Krzywa rozciąga się od najmniejszej do największej zaobserwowanej wartości.

Zmniejsz szerokość pasma o połowę, aby zobaczyć szczegóły, lub podwój ją, aby wygładzić drobne nierówności. Jeśli szczyt znika po niewielkiej zmianie, może wynikać z ustawienia wygładzania. Przy małych próbach włącz widok pojedynczych obserwacji. Jeśli wszystkie wartości w grupie są równe, zobaczysz tylko znacznik.
